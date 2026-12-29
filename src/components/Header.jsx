import { useEffect, useRef, useState } from 'react';
import { CgProfile } from "react-icons/cg";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';
import Navbar from './Navbar';

function Header() {
    const navigate = useNavigate();
    const users = useSelector((state) => state.usersdata);
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('currentUserRole');
    const currentUser = users.find((user) => user.email === email);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('email');
        localStorage.removeItem('currentUserRole');
        setProfileOpen(false);
        navigate('/login');
    };

    const displayName = currentUser?.username || 'Guest';
    const displayEmail = currentUser?.email || email || 'Not logged in';
    const initials = displayName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return (
        <header className='header-div'>
            <img src="/technomart-logo.png" alt="technomart-logo" height={100} width={150}/>
            <Navbar/>
            <section
                className={`profile-section${profileOpen ? ' profile-open' : ''}`}
                ref={profileRef}
            >
                <button
                    type="button"
                    className="profile-avatar-button"
                    aria-label={`Open profile for ${displayName}`}
                    aria-expanded={profileOpen}
                    onClick={() => setProfileOpen((open) => !open)}
                >
                    {initials ? (
                        <span className="profile-avatar-initials">{initials}</span>
                    ) : (
                        <CgProfile id="profile-image"/>
                    )}
                </button>
                <span className="profile-hover-card" role="tooltip">
                    <strong>{displayName}</strong>
                    <span>{displayEmail}</span>
                </span>

                {profileOpen && (
                    <div className="profile-popup" role="dialog" aria-label="Profile details">
                        <div className="profile-popup-header">
                            <span className="profile-popup-avatar">
                                {initials || <CgProfile/>}
                            </span>
                            <div>
                                <strong>{displayName}</strong>
                                <span>{displayEmail}</span>
                            </div>
                        </div>

                        <dl className="profile-details">
                            <div>
                                <dt>Role</dt>
                                <dd>{currentUser?.role || role || 'Guest'}</dd>
                            </div>
                            <div>
                                <dt>Email</dt>
                                <dd>{displayEmail}</dd>
                            </div>
                        </dl>

                        {currentUser ? (
                            <button type="button" className="profile-logout" onClick={handleLogout}>
                                Log out
                            </button>
                        ) : (
                            <button type="button" className="profile-logout" onClick={() => navigate('/login')}>
                                Log in
                            </button>
                        )}
                    </div>
                )}
            </section>
        </header>
    );
}

export default Header;