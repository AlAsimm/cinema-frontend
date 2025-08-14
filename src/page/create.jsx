import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../components/sidebar';
import ListFilm from '../components/listFilm';

function Create() {

    const [name, setName] = useState('');
    const [date, setDate] = useState('');
    const [description, setDescription] = useState('');
    const [stock, setStock] = useState('');
    const [storage_path, setStorage_path] = useState(null);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const token = localStorage.getItem("token")

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Sending data:', { name, date, description, stock, storage_path });
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/v1/admin/ticket', {
                name,
                date,
                description,
                stock,
                storage_path
            
            }, {
                headers : {
                    Authorization : `Bearer ${token}`,
                    "Content-Type" : "multipart/form-data"
                }
            }
        );
            setMessage(`Registration successful: ${response.data.message}`);
            console.log('Response:', response.data);
            navigate('/admin');
        } catch (error) {
            setMessage(error.response?.data?.message || 'An error occurred.');
            console.error('Error:', error.response || error.message);
        }
    };

    return (
        <>
        <div class="container-fluid">
        <div class="row">
        <Sidebar/>
        <div class="col-md-10 content-area">
                <div class="row">
                    <div class="col-md-8">
                        <h2 class="mb-4">Add New Movie</h2>
                        <div class="card">
                            <div class="card-body">
                            {message && <p className="text-center text-danger">{message}</p>}
                                <form onSubmit={handleSubmit} encType='multipart/form-data'>
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label for="title" class="form-label">Movie Title</label>
                                            <input type="text" class="form-control" id="title" placeholder="Enter movie title" value={name} onChange={(e) => setName(e.target.value)} required/>
                                        </div>
                                        <div class="col-md-6 mb-3">
                                            <label for="seats" class="form-label">Available Seats</label>
                                            <input type="number" class="form-control" id="seats" placeholder="Total seats" value={stock} onChange={(e) => setStock(e.target.value)} />
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <label for="description" class="form-label">Description</label>
                                        <textarea class="form-control" id="description" rows="3" placeholder="Enter movie description" value={description} onChange={(e) => setDescription(e.target.value)} ></textarea>
                                    </div>
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label for="date" class="form-label">Showtime</label>
                                            <input type="date" class="form-control" id="date" value={date} onChange={(e) => setDate(e.target.value)} />
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <label for="poster" class="form-label">Movie Poster</label>
                                        <input class="form-control" type="file" id="poster" accept="image/*" onChange={(e) => setStorage_path(e.target.files [0])}/>
                                    </div>
                                    <button type="submit" class="btn btn-primary">
                                        <i class="bi bi-plus-circle me-2"></i>Add Movie
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <h2 class="mb-4">Recent Movies</h2>
                        <div class="card">
                            <ul class="list-group list-group-flush">
                                <ListFilm/>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
        </>
    );
}

export default Create;

