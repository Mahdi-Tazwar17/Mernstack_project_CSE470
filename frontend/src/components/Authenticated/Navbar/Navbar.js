import axios from "axios";
import handleAxiosError from "../../../utils/ErrorHandler";
import { toast } from'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";
import {useAuth} from "../../../utils/AuthContext";
import { useEffect, useState } from "react";

const Navbar = () => {
    const naivgate = useNavigate();
    const { checkAuth } = useAuth();
    const [role, setRole] = useState(null);

    useEffect(() => {
        const verifyAuth = async () => {
            const result = await checkAuth();
            setRole(result);
        };
        verifyAuth();
    }, [checkAuth, role]);

    const logout = () => {
        axios.post("/api/user/logout")
        .then(response=>{
            toast.success(response.data.message);
            naivgate("/");
        })
        .catch(handleAxiosError);
    }
    return (
        <div className="d-flex justify-content-between w-100 shadow" style={{minHeight: "10vh", maxHeight: "10px", padding: "20px 100px"}}>
            <h4>Grocery Mart</h4>
            <div className="d-flex align-items-center gap-2">
                {role==="user" && <Link to="/user/home" style={{textDecoration: "none", color: "black"}}>Home</Link>}
                {role==="user" && <Link to="/user/cart" style={{textDecoration: "none", color: "black"}}>Cart</Link>}
                {role==="user" && <Link to="/user/order" style={{textDecoration: "none", color: "black"}}>Order</Link>}
                {role==="admin" && <Link to="/admin/dashboard" style={{textDecoration: "none", color: "black"}}>Dashboard</Link>}
                {role==="admin" && <Link to="/admin/product" style={{textDecoration: "none", color: "black"}}>Product</Link>}
                {role==="admin" && <Link to="/admin/order" style={{textDecoration: "none", color: "black"}}>Order</Link>}
                <Link to="/profile" style={{textDecoration: "none", color: "black"}}>Profile</Link>
                <p style={{textDecoration: "none", color: "black", margin: "0px", cursor: "pointer"}} onClick={logout}>Logout</p>
            </div>
        </div>
    )
}

export default Navbar;