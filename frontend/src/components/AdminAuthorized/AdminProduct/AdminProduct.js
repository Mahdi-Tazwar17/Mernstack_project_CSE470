import {useEffect, useState} from "react";
import handleAxiosError from "../../../utils/ErrorHandler";
import axios from "axios";
import ProductForm from "./ProductForm";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const AdminProduct = () => {

    const [update, setUpdate] = useState(false);
    const [form, setForm] = useState(false);
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState({
        name: "",
        imageUrl: "",
        price: "",
        quantity: ""
    })
    useEffect(()=>{
        axios.get('/api/product/get-all')
       .then(response => setProducts(response.data.products))
       .catch(handleAxiosError)
    },[])

    const open = () => {
        setForm(true);
    }

    const close = () => {
        setForm(false);
        setUpdate(false);
    }

    const openUpdate = (theProduct) => {
        setProduct(theProduct);
        setForm(true);
        setUpdate(true);
    }

    const handleDelete = (id) => {
        axios.delete(`/api/product/delete/${id}`)
       .then(response => toast.success(response.data.message))
       .catch(handleAxiosError)
    }
    return (
        <>
            {!form && <><div className="d-flex justify-content-between mb-4">
                <h2>Products</h2>
                <button className="btn btn-primary" onClick={open}>Add New Product</button>
            </div>
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Update</th>
                        <th>Delete</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id}>
                            <td><img src={product.imageUrl} alt="product" style={{width: "40px", height: "40px"}} /></td>
                            <td>{product.name}</td>
                            <td>{product.price} TK</td>
                            <td>{product.quantity}</td>
                            <td>
                                <button className="btn btn-outline-primary" onClick={() => openUpdate(product)} >Update</button>
                            </td>
                            <td>
                                <button className="btn btn-outline-danger" onClick={() => handleDelete(product._id)}>Delete</button>
                            </td>
                            <td><Link to={`/product-details/${product._id}`}><button className="btn btn-link">View</button></Link></td>
                        </tr>
                    ))}
                </tbody>
            </table></>}
            {form && 
                <div className="d-flex justify-content-center w-100">
                    <ProductForm update={update} close={close} product={product} setProduct={setProduct}/>
                </div>
            }
        </>
    )
}

export default AdminProduct;