import { Outlet } from "react-router-dom";
import AdminProduct from "../AdminProduct/AdminProduct";
import AdminOrder from "../AdminOrder/AdminOrder";
import AdminDashboard from "../AdminDashboard/AdminDashboard";

const AdminAuthorized = () => {
    return <Outlet />
}

export const adminRoutes = [
    {
        path: "/admin/dashboard",
        element: <AdminDashboard />
    },
    {
        path: "/admin/product",
        element: <AdminProduct />
    },
    {
        path: "/admin/order",
        element: <AdminOrder />
    },
]

export default AdminAuthorized;