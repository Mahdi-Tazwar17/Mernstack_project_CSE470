import {useEffect, useState} from "react";
import handleAxiosError from "../../../utils/ErrorHandler";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const AdminOrder = () => {

    const [orders, setOrders] = useState([]);

    useEffect(()=>{
        axios.get('/api/order/get-all-orders')
       .then(response => setOrders(response.data.orders))
       .catch(handleAxiosError)
    },[])

    const onChangeHandler = (e, id) => {
        axios.patch(`/api/order/update-order-status/${id}`, {status: e.target.value})
        .then(response=>toast.success(response.data.message))
        .catch(handleAxiosError);
    }

    return (
        <>
            <h2 className="text-center mb-4">Orders</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Number</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Total Price</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order._id}>
                            <td>{new Date(order.createdAt).toLocaleString()}</td>
                            <td>{order.contactNumber}</td>
                            <td>{order.email}</td>
                            <td>{order.shippingAddress}</td>
                            <td>{order.totalPrice}</td>
                            <td>
                                <select name="orderStatus" value={order.orderStatus} onChange={(e) => onChangeHandler(e, order._id)}>
                                    <option value="" disabled>Select Gender</option>
                                    <option value="placed">Placed</option>
                                    <option value="shipping">Shipping</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivering">Delivering</option>
                                    <option value="delivered">Delevered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </td>
                            <td><Link to={`/order-details/${order._id}`}><button className="btn btn-link">View</button></Link></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default AdminOrder;