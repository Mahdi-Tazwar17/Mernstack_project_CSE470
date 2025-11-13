const express = require('express');
const { addToCart, removeFromCart, updateCartQuantity, getCart, checkout, getOrders, cancel, getAllOrders, updateStatus, cancelSession, createCheckoutSession, getOrder } = require('../controllers/orderController');
const {isAuthenticatedUser, authorizeRoles} = require('../middleware/auth');

const router = express.Router();

router.post('/add-to-cart/:productId', isAuthenticatedUser, addToCart);
router.delete('/remove-from-cart/:cartId', isAuthenticatedUser, removeFromCart);
router.patch('/update-cart-quantity/:cartId', isAuthenticatedUser, updateCartQuantity);
router.get('/get-cart', isAuthenticatedUser, getCart);
router.get('/checkout/:id/:userId', checkout);
router.get('/get-orders', isAuthenticatedUser, getOrders);
router.delete('/cancel-order/:orderId', isAuthenticatedUser, cancel);
router.get('/get-all-orders', isAuthenticatedUser, authorizeRoles("admin"), getAllOrders);
router.patch('/update-order-status/:orderId', isAuthenticatedUser, authorizeRoles("admin"), updateStatus);
router.get("/cancel/:id", cancelSession);
router.post("/create-checkout-session", isAuthenticatedUser, createCheckoutSession);
router.get("/get/:id", isAuthenticatedUser, getOrder);


module.exports = router;