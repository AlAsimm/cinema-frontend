
const ListFilm = (props) => {
    return (
        <>
        <li className="list-group-item d-flex justify-content-between align-items-center">
        {props.name}
<span class="badge bg-primary rounded-pill">{props.stock} tickets</span>
</li>
        </>
    )
}

export default ListFilm