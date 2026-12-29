import { useNavigate } from "react-router-dom";
import './Dashboard.css';
import { useSelector } from "react-redux";

function Dashboard() {
    const navigate = useNavigate();
    const usersArr = useSelector((state=>state.usersdata))
    const email = localStorage.getItem('email');
    const currentUser = usersArr.find((user) => user.email === email);
    
    const handleLogout = () =>{
        localStorage.removeItem('email');
        localStorage.removeItem('currentUserRole');
        navigate('/login');
    }

    if (!currentUser) {
        return (
            <div>
                <h2>No logged-in user found.</h2>
                <button onClick={() => navigate('/login')}>Go to login</button>
            </div>
        );
    }

    return (
        <div>
            <div className="dashboard-header">
                <h1>Welcome {currentUser.username} 🖐 !!!</h1>
                <button id='logout-button' onClick={handleLogout}>Log out</button>
            </div>
            <h3>Products will be load soon..................</h3>
        </div>
    );
}

export default Dashboard;