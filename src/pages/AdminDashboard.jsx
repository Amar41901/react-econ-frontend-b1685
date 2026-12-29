import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const users = useSelector((state) => state.usersdata);
  const email = localStorage.getItem('email');
  const admin = users.find((user) => user.email === email);

  const handleLogout = () => {
    localStorage.removeItem('email');
    localStorage.removeItem('currentUserRole');
    navigate('/login');
  };

  return (
    <main className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div>
          <p>Administration</p>
          <h1>Welcome, {admin?.username ?? 'Admin'}</h1>
        </div>
        <button type="button" onClick={handleLogout}>Log out</button>
      </div>

      <section className="admin-dashboard-cards" aria-label="Admin management sections">
        <article>
          <h2>Products</h2>
          <p>Add, update, or remove products.</p>
          <Link className="admin-card-link" to="/admin/products">Manage products</Link>
        </article>
        <article>
          <h2>Users</h2>
          <p>View registered users and manage accounts.</p>
          <Link className="admin-card-link" to="/admin/users">Manage users</Link>
        </article>
        <article>
          <h2>Orders</h2>
          <p>Review and manage customer orders.</p>
        </article>
        <article>
          <h2>Carts</h2>
          <p>Monitor active shopping carts.</p>
        </article>
      </section>
    </main>
  );
}

export default AdminDashboard;
