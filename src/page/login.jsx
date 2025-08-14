import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Login() {
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/v1/auth/login', {
                username,
                password,
            });

            console.log(response)

            const role = response.data.user.role;
            const token = response.data.token;
            localStorage.setItem('token', token)
            setMessage(`Login successful: ${response.data.message}`);

            if (role === 'admin') {
                navigate("/admin");
            } else {
                navigate("/home");
            }

        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred.');
            console.error('Error:', error.response || error.message);
        }
    };

    return (
        <>
            <main className="mt-5">
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-md-5">
                            <div className="card">
                                <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                                    <h5 className="mb-0">LOGIN</h5>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-2">
                                            <label htmlFor="username">Username</label>
                                            <input type="text" className="form-control" id="username" name="username" onChange={(e) => setUsername(e.target.value)} />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password">Password</label>
                                            <input type="password" className="form-control" id="password" name="password" onChange={(e) => setPassword(e.target.value)} />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-100">
                                            Login
                                        </button>
                                    </form>
                                    {message && <div className="mt-3 alert alert-info">{message}</div>}
                                </div>
                            </div>
                            <div className="text-center mt-4">
                                Don't have an account? <Link to="/register">Register</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Login;
