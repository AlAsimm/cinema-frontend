import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/sidebar';
import ListFilm from '../components/listFilm';

function Update() {
    const { name } = useParams(); // Mengambil `name` dari URL params
    const navigate = useNavigate();
    const [data, setData] = useState({});
    const [message, setMessage] = useState("");
    const token = localStorage.getItem("token");

    // Ambil data berdasarkan ID
    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/v1/admin/ticket/${name}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const movie = response.data.data;
                setData({
                    name: movie.name || "",
                    date: movie.date || "",
                    stock: movie.stock || "",
                    description: movie.description || "",
                    storage_path: movie.storage_path || "", // Path gambar lama
                });
            } catch (error) {
                console.error("Error fetching data:", error);
                setMessage("Failed to fetch movie data.");
            }
        };

        if (name) fetchMovie(); // Pastikan `name` tersedia sebelum fetch
    }, [name, token]);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: type === "file" ? (files[0] ? files[0].name : prev.storage_path) : value,
        }));
    };

    // Fungsi untuk mengupdate data film
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const updatedData = {
            name: data.name,
            date: data.date,
            stock: Number(data.stock), // Pastikan stock dikonversi ke angka
            description: data.description,
            storage_path: data.storage_path || null, // Kirim null jika kosong
        };

        try {
            console.log("Data to be sent:", updatedData);

            const response = await axios.put(`http://127.0.0.1:8000/api/v1/admin/ticket/${name}`, updatedData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("Update Response:", response.data);
            setMessage(response.data.message || "Movie updated successfully!");
            navigate('/admin'); // Redirect ke halaman admin setelah update
        } catch (error) {
            console.error("Error updating movie:", error);
            
            if (error.response) {
                console.log("Response data:", error.response.data);
                console.log("Response status:", error.response.status);
                console.log("Response headers:", error.response.headers);
                
                setMessage(error.response.data.message || "An error occurred on the server.");
            } else if (error.request) {
                console.log("Request data:", error.request);
                setMessage("No response from server.");
            } else {
                setMessage("Error setting up request.");
            }
        }
        
    };

    return (
        <div className="container-fluid">
            <div className="row">
                <Sidebar />
                <div className="col-md-10 content-area">
                    <div className="row">
                        <div className="col-md-8">
                            <h2 className="mb-4">Update Movie</h2>
                            <div className="card">
                                <div className="card-body">
                                    {message && <p className="text-center text-danger">{message}</p>}

                                    <form onSubmit={handleSubmit}>
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="name" className="form-label">Movie Title</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    className="form-control"
                                                    id="name"
                                                    value={data.name}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="stock" className="form-label">Available Seats</label>
                                                <input
                                                    type="number"
                                                    name="stock"
                                                    className="form-control"
                                                    id="stock"
                                                    value={data.stock}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="description" className="form-label">Description</label>
                                            <textarea
                                                className="form-control"
                                                name="description"
                                                id="description"
                                                rows="3"
                                                value={data.description}
                                                onChange={handleChange}
                                            ></textarea>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label htmlFor="date" className="form-label">Showtime</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    name="date"
                                                    id="date"
                                                    value={data.date}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="poster" className="form-label">Movie Poster</label>
                                            <input
                                                className="form-control"
                                                type="file"
                                                id="poster"
                                                name="storage_path"
                                                accept="image/*"
                                                onChange={handleChange}
                                            />
                                            {data.storage_path && (
                                                <p className="mt-2">Current file: {data.storage_path}</p>
                                            )}
                                        </div>
                                        <button type="submit" className="btn btn-primary">
                                            <i className="bi bi-save me-2"></i>Update Movie
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <h2 className="mb-4">Recent Movies</h2>
                            <div className="card">
                                <ul className="list-group list-group-flush">
                                    <ListFilm />
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Update;
