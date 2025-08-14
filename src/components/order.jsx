const Order = () => {
    return (
        <>
        <div class="col-md-4 mb-4">
<div class="card movie-card">
  <img
    src="images/jb.jpg"
    class="card-img-top"
    alt="Movie 1"
  />
  <div class="card-body">
    <h5 class="card-title">Interstellar</h5>
    <p class="card-text">Sci-Fi Adventure</p>
    <small>1000 Seats Available!</small>
    <div class="d-flex justify-content-between align-items-center">
      <span class="badge bg-primary">$10/Seat</span>
      <a href="detail.html"><button class="btn btn-outline-primary">Book Tickets</button></a>
    </div>
  </div>
</div>
</div>
        </>
    )
}

export default Order