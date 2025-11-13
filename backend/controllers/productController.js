const Product = require("../models/productModel");

exports.getProduct = async (req, res, next) => {
    try{
        const product = await Product.findById(req.params.id);
        if(!product) { 
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json({product, message: "Product fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}

exports.getProducts = async (req, res, next) => {
    try{
        const product = await Product.find({ status:"available", quantity: { $gt: 0 } });
        if(!product) { 
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json({product, message: "Product fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.getAll = async (req, res, next) => {
    try{
        const products = await Product.find({status:"available" });
        if(!products) { 
            return res.status(404).json({message: "Products not found"});
        }
        res.status(200).json({products, message: "Products fetched successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.create = async (req, res, next) => {
    try{
        if(!req.body.name ||!req.body.imageUrl ||!req.body.price ||!req.body.quantity) {
            return res.status(400).json({message: "Missing required fields"});
        }
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({product: newProduct, message: "Product created successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.update = async (req, res, next) => {
    try{
        if(!req.body.name ||!req.body.imageUrl ||!req.body.price ||!req.body.quantity) {
            return res.status(400).json({message: "Missing required fields"});
        }
        const product = await Product.findByIdAndUpdate(req.params.productId, req.body, {new: true});
        if(!product) { 
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json({product, message: "Product updated successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
};

exports.deleteProduct = async (req, res, next) => {
    try{
        const product = await Product.findByIdAndUpdate(req.params.productId, {status: "unavailable"}, {new: true});
        if(!product) { 
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json({message: "Product deleted successfully"});
    } catch(err){
        res.status(400).json({message: err.message});
    }
}