const Product = require("../models/productModel");
const Order = require("../models/orderModel");
const Cart = require("../models/cartModel");
const stripe = require("stripe")(process.env.STRIPE_SECRET);
const bcrypt = require("bcryptjs");

exports.addToCart = async (req, res, next) => {
    try{
        const product = await Product.findById(req.params.productId);
        if(!product) { 
            return res.status(404).json({message: "Product not found"});
        }
        const cart = await Cart.findOne({user: req.user.id, product: product._id, processed: false});
        if (!cart) {
            const newCart = new Cart({user: req.user.id, product: product._id, quantity: req.body.quantity});
            await newCart.save();
            return res.status(200).json({message: "Product added to cart"});
        } else {
            return res.status(400).json({message: "Item already in the cart"});
        }
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.removeFromCart = async (req, res, next) => {
    try{
        const cart = await Cart.findByIdAndDelete(req.params.cartId);
        if(!cart) { 
            return res.status(404).json({message: "Product not found in cart"});
        }
        res.status(200).json({message: "Product removed from cart"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.updateCartQuantity = async (req, res, next) => {
    try{
        const cart = await Cart.findByIdAndUpdate(req.params.cartId, {quantity: req.body.quantity}, {new: true});
        if(!cart) { 
            return res.status(404).json({message: "Product not found in cart"});
        }
        res.status(200).json({message: "Product quantity updated in cart"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.getCart = async (req, res, next) => {
    try{
        const cart = await Cart.find({user: req.user.id, processed: false}).populate('product');
        if(!cart) { 
            return res.status(404).json({message: "Cart not found"});
        }
        let totalPrice = 0;
        cart.forEach(item => {
            totalPrice += parseInt(item.product.price, 10) * item.quantity;
        });
        res.status(200).json({cart, totalPrice, message: "Cart fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.createCheckoutSession = async (req, res, next) => {

    try {
        const orderInfo = req.body;
        orderInfo.user = req.user.id;
        const order = new Order(orderInfo);
        await order.save();
        const carts = await Cart.find({user: req.user.id, processed: false}).populate('product');
        if(!carts) { 
            return res.status(404).json({message: "Cart not found"});
        }
        const lineItems = carts.map((cart)=>({
            price_data:{
                currency:"bdt",
                product_data:{
                    name:cart.product.name,
                    images:[cart.product.imageUrl]
                },
                unit_amount: parseInt(cart.product.price) * 100,
            },
            quantity:cart.quantity
        }));

        const session = await stripe.checkout.sessions.create({
            payment_method_types:["card"],
            line_items:lineItems,
            mode:"payment",
            success_url:`http://localhost:8080/api/order/checkout/${order._id}/${req.user.id}`,
            cancel_url:`http://localhost:8080/api/order/cancel/${order._id}`,
        });
        order.paymentSessionId = await bcrypt.hash(session.id, 10);
        await order.save();
        res.json({url:session.url});
    } catch (e) {
        console.log(e);
        res.status(400).json({message: e.message});
    }
}

exports.cancelSession = async(req, res, next) => {
    try{
        await Order.findByIdAndDelete(req.params.id);
        res.redirect("http://localhost:3000/user/home");
    } catch(err){
        res.redirect("http://localhost:3000/user/home");
    }
}

exports.checkout = async (req, res, next) => {
    try{
        const cart = await Cart.find({user: req.params.userId, processed: false}).populate('product');
        cartItems = [];
        cart.forEach(async item => {
            item.processed = true;
            item.product.quantity = (item.product.quantity - item.quantity);
            item.product.save();
            item.save();
            cartItems.push(item._id);
        });
        const order = await Order.findById(req.params.id);
        order.items = cartItems;
        await order.save();
        res.redirect("http://localhost:3000/user/home");
    } catch(err){
        res.redirect("http://localhost:3000/user/home");
    }
};

exports.getOrder = async (req, res, next) => {
    try{
        const order = await Order.findById(req.params.id)
        .populate({
          path: 'items',
          populate: {
            path: 'product',
            model: 'Product',
          },
        })
        .exec();
        if(!order) { 
            return res.status(404).json({message: "Order not found"});
        }
        res.status(200).json({order, message: "Order fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.getOrders = async (req, res, next) => {
    try{
        const orders = await Order.find({user: req.user.id}).sort({createdAt: -1});
        res.status(200).json({orders, message: "Orders fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.getAllOrders = async (req, res, next) => {
    try{
        const orders = await Order.find();
        res.status(200).json({orders, message: "Orders fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.updateStatus = async (req, res, next) => {
    try{
        const order = await Order.findByIdAndUpdate(req.params.orderId, {orderStatus: req.body.status}, {new: true});
        if(!order) { 
            return res.status(404).json({message: "Order not found"});
        }
        res.status(200).json({message: "Order status updated successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.cancel = async (req, res, next) => {
    try{
        let order = await Order.findById(req.params.orderId);
        if(!order) { 
            return res.status(404).json({message: "Order not found"});
        }
        if (order.orderStatus !== "placed") {
            return res.status(400).json({message: "Cannot cancel order now"});
        }
        order = await Order.findByIdAndUpdate(req.params.orderId, {orderStatus: "cancelled"}, {new: true});
        order.items.forEach(async itemId => {
            const item = await Cart.findByIdAndUpdate(itemId, {processed: false}, {new: true}).populate("product");
            item.product.quantity = (item.product.quantity + item.quantity);
            item.product.save();
            item.save();
        });
        res.status(200).json({message: "Order cancelled successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};