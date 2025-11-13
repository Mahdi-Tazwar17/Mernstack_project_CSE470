import axios from "axios";
import { useEffect, useState } from "react";
import handleAxiosError from "../../../utils/ErrorHandler";
import "./OrderDetails.css";
import { useParams } from "react-router-dom";

const OrderDetails = () => {
    const {id} = useParams();
    const [order, setOrder] = useState({});
    const [products, setProducts] = useState([]);
    const statuses = ["placed", "shipping", "shipped", "delivering", "delivered"];
    const [status, setStatus] = useState("placed");
    const currentIndex = statuses.indexOf(status);
    useEffect(()=>{
        axios.get(`/api/order/get/${id}`)
        .then(response =>{
            setOrder(response.data.order);
            setProducts(response.data.order.items);
            setStatus(response.data.order.orderStatus);
        })
        .catch(handleAxiosError)
    },[])
    return (
        <div>
        <div className="d-flex align-items-center gap-2">
            <h2>Order Details</h2>
            <h2>({order.totalPrice} TK)</h2>
        </div>
        <div className="d-flex justify-content-center w-100 progress-container">
      {statuses.map((item, index) => (
        <div key={index} className="progress-step w-100">
          <div className={`circle ${index <= currentIndex ? 'filled' : ''}`}>
            {index <= currentIndex && <i className="fas fa-check"></i>}
          </div>
          <div className={`label ${index <= currentIndex ? 'active' : ''}`}>
            {item}
          </div>
          {index < statuses.length - 1 && (
            <div className={`line ${index < currentIndex ? 'filled' : ''}`}></div>
          )}
        </div>
      ))}
        </div>
        <p><strong>Contact:</strong> {order.contactNumber}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Shipping Address:</strong> {order.shippingAddress}</p>
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                {products.map(product =>(
                    <tr key={product._id} >
                        <td><img src={product.product.imageUrl} alt="product" style={{width: "40px", height: "40px"}} /></td>
                        <td>{product.quantity}</td>
                        <td>{product.product.price} TK</td>
                    </tr>

                ))}
                </tbody>
                </table>
    </div>
    )
}

export default OrderDetails;