import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import {Routes, Route} from 'react-router-dom';
import Login from './pages/Login';
import AddToCart from './pages/AddToCart';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UsersJson from './pages/usersJson';
import {store} from './app/store';
import {Provider} from 'react-redux';

function App(props) {
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/carts' element={<AddToCart/>}/>
        {/* <Route path='/payment' element={<Dashboard/>}/> */}
        <Route path='/signin' element={<Register/>}/>
        <Route path='/users' element={<UsersJson/>}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;