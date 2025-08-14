import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Sending data:', { username, password, role });
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/v1/auth/register', {
                username,
                password,
                role,
            });
            setMessage(`Registration successful: ${response.data.message}`);
            console.log('Response:', response.data);
            navigate('/');
        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred.');
            console.error('Error:', error.response || error.message);
        }
    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="row w-100">
                <div className="col-md-4 mx-auto">
                    <div className="card p-4">
                        <div className="card-body">
                            <h3 className="text-center mb-4">Register</h3>
                            {message && <p className="text-center text-danger">{message}</p>}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="username"
                                        placeholder="Enter your username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="role" className="form-label">Role</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="role"
                                        placeholder="Enter your role"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Register</button>
                            </form>
                            <div className="text-center mt-2">
                                <span>Already have an account? <Link to="/">Login</Link></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
