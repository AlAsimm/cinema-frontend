import { Link } from "react-router-dom"

const Showcase = (props) => {

    
    return (
        <div className="showcase-item">
            <div className="showcase-content">
                <img src={props.storage_path} alt={props.name} />
                <h1>{props.name}</h1>
                <p>{props.description}</p>
                
                <Link to={`/detail/${props.name}`}>
                    <button className="btn btn-outline-primary">Book Tickets</button>
                </Link>
            </div>
        </div>
    )
}

export default Showcase
