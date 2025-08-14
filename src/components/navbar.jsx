
const Navbar = () => {
    return (
        <>
         <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container">
        <a class="navbar-brand" href="/index">CinemaVibe</a>
        <div class="navbar-nav ms-auto">
          <a class="nav-item nav-link" href="/index">Movies</a>
          <a class="nav-item nav-link" href="/order">My Tickets</a>
          <a class="nav-item nav-link" href="/">Login</a>
        </div>
      </div>
    </nav>
        </>
    )
}

export default Navbar