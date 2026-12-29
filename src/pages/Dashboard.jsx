import { useLocation, useNavigate } from "react-router-dom";
import './Dashboard.css';
import { useSelector } from "react-redux";

function Dashboard(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const usersArr = useSelector((state=>state.usersdata))
    console.log("Data from login in dashboard: ",usersArr);
    
    const handleLogout = () =>{
        localStorage.removeItem('email');
        navigate('/signin');
    }

    return (
        <div>
            <div className="dashboard-header">
                <h1>Welcome {usersArr[0].username} 🖐 !!!</h1>
                <button id='logout-button' onClick={handleLogout}>Log out</button>
            </div>
            <h3>Products will be load soon..................</h3>
        </div>
    );
}

export default Dashboard;