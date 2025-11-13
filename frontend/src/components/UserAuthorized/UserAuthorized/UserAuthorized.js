import { Outlet } from "react-router-dom";
import Home from "../Home/Home";
import Cart from "../Cart/Cart";
import Checkout from "../Checkout/Checkout";
import Order from "../Order/Order";

const UserAuthorized = () => {
    return <Outlet />
}

export const userRoutes = [
    {
        path: "/user/home",
        element: <Home />
    },
    {
        path: "/user/cart",
        element: <Cart final={false} />
    },
    {
        path: "/user/checkout",
        element: <Checkout />
    },
    {
        path: "/user/order",
        element: <Order />
    },
]

export default UserAuthorized;