export default function Card() {
  return (
    <div className="col-md-4 mb-4">
      <div className="card custom-card h-100 shadow-sm">
        
        <img
          src="https://kemetconstructing.com/img/const%20service/const3.jpg"
          className="card-img-top"
          alt="Card visual"
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold mb-2">Card Title</h5>

          <p className="card-text text-muted small flex-grow-1">
            T90 Destroyed in Russian-Ukrainian war :(
          </p>

          <button className="btn btn-outline-primary mt-2 align-self-start">Read More </button>
        </div>
      </div>
    </div>
  );
}
