import { Outlet } from "react-router-dom";
import Footer from "../../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Profile from "../Profile/Profile";
import UserAuthorized, { userRoutes } from "../../UserAuthorized/UserAuthorized/UserAuthorized";
import AdminAuthorized, { adminRoutes } from "../../AdminAuthorized/AdminAuthorized/AdminAuthorized";
import AuthorizedRoute from "../../../utils/AuthorizedRoute";
import OrderDetails from "../OrderDetails/OrderDetails";
import ProductDetails from "../ProductDetails/ProductDetails";

const Authenticated = () => {
    return (
        <>
        <Navbar />
        <div style={{width: "100%", minHeight: "80vh", padding: "50px"}} >
            <Outlet />
        </div>
        <Footer />
        </>
    )
}

export const authenticatedRoutes = [
    {
        path: "/profile",
        element: <Profile />
    },
    {
        path: "/product-details/:id",
        element: <ProductDetails />
    },
    {
        path: "/order-details/:id",
        element: <OrderDetails />
    },
    {
        path: "/user",
        element: <AuthorizedRoute role="user"><UserAuthorized /></AuthorizedRoute>,
        children: userRoutes,
    },
    {
        path: "/admin",
        element: <AuthorizedRoute role="admin"><AdminAuthorized /></AuthorizedRoute>,
        children: adminRoutes,
    },
]

export default Authenticated;