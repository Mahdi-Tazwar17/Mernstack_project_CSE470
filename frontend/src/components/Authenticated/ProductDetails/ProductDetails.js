import {useEffect, useState} from "react";
import axios from "axios";
import handleAxiosError from "../../../utils/ErrorHandler";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
    const [product, setProduct] = useState({});
    const {id} = useParams();
    useEffect(()=>{
        axios.get(`/api/product/get/${id}`)
       .then(res => setProduct(res.data.product))
       .catch(handleAxiosError);
    },[])
    return (
        <div className="d-flex justify-content-center align-items-center w-100" style={{minHeight: "65vh"}}>
            <div className="d-flex flex-column justify-content-center align-items-center shadow" style={{width: "40%", borderRadius: "10px", padding: "20px"}}>
                <img src={product.imageUrl} alt={product.name} style={{width: "200px", height: "200px"}} />
                <h2>{product.name}</h2>
                <p>{product.price} TK</p>
                <p>Quantity: {product.quantity}</p>
                <p>{product.status}</p>
            </div>
        </div>
    )
}

export default ProductDetails;