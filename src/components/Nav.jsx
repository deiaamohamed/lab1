export default function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid px-4">
        <a className="navbar-brand" href="#">DODO</a>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <a className="nav-link active">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
