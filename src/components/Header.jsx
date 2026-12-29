import React from 'react';
import { CgProfile } from "react-icons/cg";
import './Header.css';
import Navbar from './Navbar';

function Header(props) {
    const email = localStorage.getItem('email');
    return (
        <header className='header-div'>
            <img src="/technomart-logo.png" alt="technomart-logo" height={100} width={150}/>
            <Navbar/>
            <section className='profile-section'>
                <CgProfile id='profile-image'/>
                <label htmlFor="">Email:- <b>{email}</b></label>
            </section>
        </header>
    );
}

export default Header;