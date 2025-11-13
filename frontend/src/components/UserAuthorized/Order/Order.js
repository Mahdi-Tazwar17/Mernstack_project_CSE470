import axios from "axios";
import { useEffect, useState } from "react";
import handleAxiosError from "../../../utils/ErrorHandler";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Order = () => {

    const [orders, setOrders] = useState([]);

    useEffect(()=>{
        axios.get('/api/order/get-orders')
        .then(response => setOrders(response.data.orders))
        .catch(handleAxiosError)
    },[])

    const cancelOrder = (orderId) => {
        axios.delete(`/api/order/cancel-order/${orderId}`)
       .then(response => toast.success(response.data.message))
       .catch(handleAxiosError);
    }

    return (
        <>
        <table className="table">
            <thead>
                <tr>
                    <th>Order Date</th>
                    <th>Number</th>
                    <th>Email</th>
                    <th>Order Status</th>
                    <th>Total Price</th>
                    <th>Cancel Order</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {orders.map(order => (
                    <tr key={order._id}>
                        <td>{new Date(order.createdAt).toLocaleString()}</td>
                        <td>{order.contactNumber}</td>
                        <td>{order.email}</td>
                        <td>{order.orderStatus}</td>
                        <td>{order.totalPrice}</td>
                        <td><button className={`btn ${order.orderStatus === 'placed' ? "btn-outline-danger":"btn-disabled"}`} onClick={() => cancelOrder(order._id)}>Cancel</button></td>
                        <td><Link to={`/order-details/${order._id}`}><button className="btn btn-link">View</button></Link></td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}

export default Order;