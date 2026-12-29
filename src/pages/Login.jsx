import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [RegisteredUsers, setRegisteredUsers] = useState(null);

    const [errors, setErrors] = useState({});
    const [loginError, setLoginError] = useState("");

    const userInLogin = useSelector((state)=>state.usersdata);
    console.log("Users data in login file: ", userInLogin)

    // Load Registered Users
    useEffect(() => {
        const email = localStorage.getItem("email");

        // If no registered users exist, redirect to registration page
        if (!email) {
            alert("No registered user found. Please register first.");
            navigate("/signin");
        }
        // console.log("before setting value: ", token)
        setRegisteredUsers(email);
    }, [navigate]);

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors({});
        setLoginError("");
    };

    // Form Validation
    const validateForm = () => {
        let newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Login
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const user = userInLogin.find(
            (u) =>
                u.email === formData.email &&
                u.password === formData.password
        );
        console.log("User in submit of login: ", user)
        if (!user) {
            setLoginError("Invalid Email or Password");
            return;
        }

        // Fake Token
        // const token = btoa(
        //     JSON.stringify({
        //         id: user.id,
        //         username: user.username,
        //         email: user.email,
        //         role: user.role,
        //         exp: Date.now() + 86400000,
        //     })
        // );

        // localStorage.setItem("token", token);
        // localStorage.setItem("currentUser", JSON.stringify(user));

        alert("Login Successful");
        navigate('/');

        // Role Based Navigation
        // if (user.role === "admin") {
        //     navigate("/admin/dashboard");
        // } else {
        //     navigate("/customer/dashboard");
        // }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">

                <div className="col-lg-5 col-md-7">

                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Login
                            </h2>

                            <form onSubmit={handleSubmit}>

                                {/* Email */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className={`form-control ${errors.email ? "is-invalid" : ""
                                            }`}
                                        placeholder="Enter Email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                    {errors.email && (
                                        <div className="invalid-feedback">
                                            {errors.email}
                                        </div>
                                    )}

                                </div>

                                {/* Password */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className={`form-control ${errors.password ? "is-invalid" : ""
                                            }`}
                                        placeholder="Enter Password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />

                                    {errors.password && (
                                        <div className="invalid-feedback">
                                            {errors.password}
                                        </div>
                                    )}

                                </div>

                                {loginError && (
                                    <div className="alert alert-danger">
                                        {loginError}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Login
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Login;