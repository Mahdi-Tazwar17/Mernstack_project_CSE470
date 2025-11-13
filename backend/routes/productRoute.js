const express = require('express');
const { getProduct, getProducts, getAll, create, update, deleteProduct } = require('../controllers/productController');
const {isAuthenticatedUser, authorizeRoles} = require('../middleware/auth');

const router = express.Router();

router.get('/get/:id', getProduct);
router.get('/get', getProducts);
router.get('/get-all',isAuthenticatedUser, authorizeRoles("admin"), getAll)
router.post('/create', isAuthenticatedUser, authorizeRoles("admin"), create);
router.patch('/update/:productId', isAuthenticatedUser, authorizeRoles("admin"), update);
router.delete('/delete/:productId', isAuthenticatedUser, authorizeRoles("admin"), deleteProduct);


module.exports = router;