const Sidebar = () => {
    return (
        <>
            <div class="col-md-2 sidebar">
                <h4 class="text-center mb-4">
                    <i class="bi bi-film me-2"></i>Movie Admin
                </h4>
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <a class="nav-link" href="/create">
                            <i class="bi bi-plus-circle me-2"></i>Add Movie
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" href="/admin">
                            <i class="bi bi-list-ul me-2"></i>Movie List
                        </a>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default Sidebar