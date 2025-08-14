import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../admin.css";
import Sidebar from '../components/sidebar';
import Datafilm from '../components/Datafilm';


function Admin() {

    const [list, setList] = useState([])

    return (
        <>
         <div class="container-fluid">
         <div class="row">
        <Sidebar/>
        <div class="col-md-10 content-area">
                <div class="row">
                    <div class="col-12">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h2>Movie List</h2>
                            <a href="/create">
                                <button class="btn btn-primary">
                                    <i class="bi bi-plus-circle me-2"></i>Add New Movie
                                </button>
                            </a>
                        </div>
                        
                        <div class="card">
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-hover">
                                        <thead class="table-light">
                                            {/* <tr >
                                                <th>Poster</th>
                                                <th>Title</th>
                                                <th>Stock</th>
                                                <th>Description</th>
                                                <th>Showtime</th>
                                                <th>Actions</th>
                                            </tr> */}
                                        </thead>
                                        <tbody>
                            <Datafilm/>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            </div>
        </>
    );
}


export default Admin;
