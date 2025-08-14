import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Datafilm() { 
    const [tickets, setTickets] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        try {
            const response = await axios.get("http://127.0.0.1:8000/api/v1/admin/tickets", {
                headers: {
                    "Authorization": `Bearer ${token}`,
                }
            });

            setTickets(response.data.data);
        } catch (error) {
            console.error("Error fetching movies:", error.response || error.message);
        }
    };

    const handleDelete = async (id) => {

        try {
            await axios.delete(`http://127.0.0.1:8000/api/v1/admin/ticket/${id}`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                }
            });

            // Hapus tiket dari state agar tampilan diperbarui
            setTickets(tickets.filter(ticket => ticket.id !== id));
            alert("Tiket berhasil dihapus.");
        } catch (error) {
            console.error("Error deleting ticket:", error.response || error.message);
            alert("Gagal menghapus tiket.");
        }
    };

    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Stock</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {tickets.length > 0 ? (
                    tickets.map((ticket) => (
                        <tr key={ticket.id}>
                            <td>
                                <img src={`http://127.0.0.1:8000/storage/${ticket.storage_path}`} alt={ticket.name} width="50"/>
                            </td>
                            <td>{ticket.name}</td>
                            <td>{ticket.stock}</td>
                            <td>{ticket.description}</td>
                            <td>{ticket.date}</td>
                            <td>
                                <Link to={`/update/${ticket.name}`}>
                                    <button className="btn btn-warning me-2">Edit</button>
                                </Link>
                                <button className="btn btn-danger" onClick={() => handleDelete(ticket.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="6" className="text-center">No movies available</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}

export default Datafilm;
