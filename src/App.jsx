import Header from './components/Header';
import Footer from './components/Footer';
import {Routes, Route, Navigate} from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import AddToCart from './pages/AddToCart';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import UsersJson from './pages/UsersJson';
import AdminProducts from './pages/AdminProducts';
import Payment from './pages/Payment';
import Wishlist from './pages/Wishlist';
import AdminUsers from './pages/AdminUsers';

function AdminRoute({ children }) {
  const users = useSelector((state) => state.usersdata);
  const email = localStorage.getItem('email');
  const role = localStorage.getItem('currentUserRole');
  const currentUser = users.find((user) => user.email === email);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (role !== 'admin' || currentUser.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
}

function CustomerRoute({ children }) {
  const users = useSelector((state) => state.usersdata);
  const email = localStorage.getItem('email');
  const role = localStorage.getItem('currentUserRole');
  const currentUser = users.find((user) => user.email === email);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (role !== 'customer' || currentUser.role !== 'customer') {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route
          path='/carts'
          element={
            <CustomerRoute>
              <AddToCart/>
            </CustomerRoute>
          }
        />
        <Route
          path='/payment'
          element={
            <CustomerRoute>
              <Payment/>
            </CustomerRoute>
          }
        />
        <Route
          path='/wishlist'
          element={
            <CustomerRoute>
              <Wishlist/>
            </CustomerRoute>
          }
        />
        <Route path='/signin' element={<Register/>}/>
        <Route path='/users' element={<UsersJson/>}/>
        <Route
          path='/admin/dashboard'
          element={
            <AdminRoute>
              <AdminDashboard/>
            </AdminRoute>
          }
        />
        <Route
          path='/admin/products'
          element={
            <AdminRoute>
              <AdminProducts/>
            </AdminRoute>
          }
        />
        <Route
          path='/admin/users'
          element={
            <AdminRoute>
              <AdminUsers/>
            </AdminRoute>
          }
        />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;