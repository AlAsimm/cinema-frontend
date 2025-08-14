import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Price from "../components/Price";
import "../detail.css";

const token = localStorage.getItem("token");

function Detail() {
  const { name } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate(); // Untuk navigasi setelah pembelian

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/v1/ticket/${name}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        console.log("Movie data:", response.data.data);
        setMovie(response.data.data);
      })
      .catch((error) => console.error("Error fetching movie:", error));
  }, [name]);

  // Fungsi untuk membeli tiket
  const handlePurchase = () => {
    axios
      .post(
        `http://127.0.0.1:8000/api/v1/ticket/${name}`, // Endpoint pembelian tiket
        {}, // Jika tidak ada body data, tetap kirim objek kosong
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((response) => {
        console.log("Order successful:", response.data);
        alert("Ticket purchased successfully!");
        navigate("/order"); // Arahkan ke halaman Ordered
      })
      .catch((error) => {
        console.error("Error purchasing ticket:", error);
        alert("Failed to purchase ticket.");
      });
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="movie-header text-center">
        <div className="container">
          <h1>{movie.name}</h1>
          <p>{movie.description}</p>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-8">
            <div className="ticket-card p-4">
              <h3>Select Showtime & Tickets</h3>
              <h6>{movie.stock} Seats Left!</h6>
              <h4 className="mt-4">Ticket Prices</h4>
              <Price />
              <div className="mt-4">
                <h4>Total Cost: <span id="totalCost">$0.00</span></h4>
                <button className="btn btn-primary w-100 mt-3" onClick={handlePurchase}>
                  Proceed to Seats
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <img
                src={`http://127.0.0.1:8000/storage/${movie.storage_path}`}
                className="card-img-top"
                alt={movie.name}
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Detail;
