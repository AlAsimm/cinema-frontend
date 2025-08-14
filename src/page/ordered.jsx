import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import MovieCard from "../components/movieCard";
import Footer from "../components/Footer";
import "../order.css";

const token = localStorage.getItem("token");

function Order() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/v1/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        console.log("Data dari API:", response.data);

        if (response.data && Array.isArray(response.data.data)) {
          const ticketIds = response.data.data.map((order) => order.ticket_id); // Ambil semua ticket_id

          // Fetch detail setiap tiket berdasarkan ticket_id
          Promise.all(
            ticketIds.map((id) =>
              axios
                .get(`http://127.0.0.1:8000/api/v1/ticket/${id}`, {
                  headers: { Authorization: `Bearer ${token}` },
                })
                .then((res) => res.data)
            )
          )
            .then((ticketDetails) => {
              console.log("Detail tiket:", ticketDetails);
              setTickets(ticketDetails);
              setLoading(false);
            })
            .catch((error) => {
              console.error("Error fetching ticket details:", error);
              setLoading(false);
            });
        } else {
          console.log("Format data tidak valid atau kosong");
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error saat mengambil data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h2 className="mb-4">Your Ordered Tickets</h2>
        <div className="row">
          {loading ? (
            <p>Loading...</p>
          ) : tickets.length > 0 ? (
            tickets.map((ticket) => (
              <MovieCard
                key={ticket.id}
                storage_path={ticket.storage_path} // Pastikan sesuai dengan API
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

export default Order;
