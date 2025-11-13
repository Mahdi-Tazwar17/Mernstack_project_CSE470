import axios from "axios";
import { useState } from "react";
import handleAxiosError from "../../../utils/ErrorHandler";

const AdminDashboard = () => {
    const [analytics, setAnalytics] = useState([]);

    useState(()=>{
        axios.get("/api/user/analytics")
        .then(response=>{
            setAnalytics([
                {
                    title: "Total Users",
                    value: response?.data?.analytics?.totalUsers,
                    icon: "users"
                },
                {
                    title: "Total Products",
                    value: response?.data?.analytics?.totalProducts,
                    icon: "cube"
                },
                {
                    title: "Total Sales",
                    value: response?.data?.analytics?.totalSales,
                    icon: "bag-shopping"
                },
                {
                    title: "Total Orders",
                    value: response?.data?.analytics?.totalOrders,
                    icon: "truck-fast"
                },
                {
                    title: "Total Revenue",
                    value: `${response?.data?.analytics?.totalRevenue} TK`,
                    icon: "money-bill-trend-up"
                },
                {
                    title: "Total Quantity",
                    value: response?.data?.analytics?.totalQuantity,
                    icon: "gauge-simple"
                }
            ]);
        }).catch(handleAxiosError);
    },[])
    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome to the admin dashboard!</p>
            <div className="d-flex flex-wrap gap-2">
                {
                    analytics.map(item => (
                        <div key={item.title}>
                            <div className="d-flex flex-column justify-content-center align-items-center shadow border" style={{padding: "20px", height: "200px", width: "200px", borderRadius: "10px"}}>
                                <div className="mb-3"><i class={`fa-solid fa-${item.icon} fa-2xl`}></i></div>
                                <h5 className="m-0 text-center">{item.title}</h5>
                                <p className="card-text" style={{fontWeight: "bold"}}>{item.value}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
 
    )
}

export default AdminDashboard;