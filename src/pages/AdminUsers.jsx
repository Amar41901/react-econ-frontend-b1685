import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser, removeUser } from '../features/usersSlice';
import './AdminUsers.css';

const emptyUser = {
  username: '',
  email: '',
  password: '',
};

function AdminUsers() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.usersdata);
  const sessionEmail = localStorage.getItem('email');
  const [formData, setFormData] = useState(emptyUser);
  const [editingEmail, setEditingEmail] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    const normalizedEmail = formData.email.trim().toLowerCase();

    if (!formData.username.trim()) {
      nextErrors.username = 'Username is required';
    } else if (formData.username.trim().length < 3) {
      nextErrors.username = 'Username must be at least 3 characters';
    }

    if (!normalizedEmail) {
      nextErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(normalizedEmail)) {
      nextErrors.email = 'Invalid email address';
    } else {
      const duplicate = users.some(
        (user) =>
          user.email.toLowerCase() === normalizedEmail &&
          user.email.toLowerCase() !== editingEmail?.toLowerCase()
      );
      if (duplicate) nextErrors.email = 'An account already exists with this email';
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(emptyUser);
    setEditingEmail(null);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (editingEmail) {
      dispatch(updateUser({
        originalEmail: editingEmail,
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
      }));
    } else {
      dispatch(addUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: 'customer',
      }));
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (user) => {
    setFormData({
      username: user.username,
      email: user.email,
      password: user.password,
    });
    setEditingEmail(user.email);
    setErrors({});
    setShowForm(true);
  };

  const handleDelete = (user) => {
    if (user.role === 'admin') {
      window.alert('The application admin account cannot be deleted.');
      return;
    }

    if (user.email.toLowerCase() === sessionEmail?.toLowerCase()) {
      window.alert('The current session user cannot be deleted.');
      return;
    }

    if (window.confirm(`Delete user "${user.username}"?`)) {
      dispatch(removeUser(user.email));
    }
  };

  return (
    <main className="admin-users">
      <div className="admin-users-header">
        <div>
          <p>Administration</p>
          <h1>Users</h1>
        </div>
        <button
          type="button"
          className="add-user-button"
          onClick={() => {
            resetForm();
            setShowForm((visible) => !visible);
          }}
        >
          {showForm ? 'Close form' : 'Add new user'}
        </button>
      </div>

      {showForm && (
        <form className="user-form" onSubmit={handleSubmit}>
          <h2>{editingEmail ? 'Update user' : 'Add customer'}</h2>
          <div className="user-form-grid">
            <label>
              Username
              <input name="username" value={formData.username} onChange={handleChange} />
              {errors.username && <span className="field-error">{errors.username}</span>}
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>
          </div>

          <button type="submit" className="save-user-button">
            {editingEmail ? 'Update user' : 'Create customer'}
          </button>
        </form>
      )}

      <section className="user-list" aria-label="Registered users">
        {users.length === 0 ? (
          <p className="empty-users">No users found.</p>
        ) : (
          users.map((user) => {
            const isAdmin = user.role === 'admin';
            return (
              <article className="user-row" key={user.email}>
                <div className="user-avatar" aria-hidden="true">
                  {user.username?.charAt(0).toUpperCase()}
                </div>
                <div className="user-details">
                  <h2>{user.username}</h2>
                  <p>{user.email}</p>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </div>
                <div className="user-actions">
                  <button
                    type="button"
                    disabled={isAdmin}
                    onClick={() => handleEdit(user)}
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    className="delete-user-button"
                    disabled={isAdmin}
                    onClick={() => handleDelete(user)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}

export default AdminUsers;
