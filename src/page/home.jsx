import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/navbar';
import Showcase from '../components/showcase';
import MovieCard from '../components/movieCard';
import Footer from '../components/Footer';
import "../home.css";

const token = localStorage.getItem("token");

function Home() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/v1/tickets", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log("Response data:", response.data); // Cek struktur data API
  
        // Pastikan `response.data.data` adalah array
        if (response.data && Array.isArray(response.data.data)) {
          setTickets(response.data.data); // ✅ Ambil array dari `data`
        } else {
          console.error("Data format incorrect:", response.data);
          setTickets([]); // Kosongkan jika format salah
        }
      })
      .catch((error) => {
        console.error("Error fetching tickets:", error);
      });
  }, []);
  
  

  return (
    <>
      <Navbar />
      <div className="banner">
        <div className="movie-showcase">
        {tickets.length > 0 ? (
            tickets.map((ticket) => (
              <Showcase
                key={ticket.id}
                name={ticket.name}
                description={ticket.description}
              />
            ))
          ) : (
            <p>No movies available</p>
          )}
          
        </div>
      </div>

      <div className="container mt-5">
        <h2 className="mb-4">Now Showing</h2>
        <div className="row">
          {tickets.length > 0 ? (
            tickets.map((ticket) => (
              <MovieCard
                key={ticket.id}
                storage_path={ticket.storage_path}
                name={ticket.name}
                description={ticket.description}
                date={ticket.date}
                stock={ticket.stock}
              />
            ))
          ) : (
            <p>No movies available</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
