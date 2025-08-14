import { Link } from "react-router-dom";

const MovieCard = (props) => {
  return (
      <div className="col-md-4 mb-4">
          <div className="card">
              <img src={`http://127.0.0.1:8000/storage/${props.storage_path}`} className="card-img-top" alt={props.name} />
              <div className="card-body">
                  <h5 className="card-title">{props.name}</h5>
                  <p className="card-text">{props.description}</p>
                  <p><strong>Showtime:</strong> {props.date}</p>
                  <p><strong>Seats Available:</strong> {props.stock}</p>
                  <Link to={`/detail/${props.name}`}>
                  <button className="btn btn-primary">Book Now</button>
                </Link>
                  
              </div>
          </div>
      </div>
  );
}

export default MovieCard;
