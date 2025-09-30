export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container text-md-left">
        <div className="row text-start">
          {/* Colonna 1 */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold">CHI SIAMO</h6>
            <ul className="list-unstyled">
              <a href="#" className="text-white text-decoration-none">
                <li>My Favorite Lego</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>About Us</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>Sostenibilità</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>Lavora con noi</li>
              </a>
            </ul>
          </div>

          {/* Colonna 2 */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold">Supporto</h6>
            <ul className="list-unstyled">
              <a href="#" className="text-white text-decoration-none">
                <li>Contattaci</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>Spedizioni e resi</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>Istruzioni</li>
              </a>
              <a href="#" className="text-white text-decoration-none">
                <li>Termini e condizioni</li>
              </a>
            </ul>
          </div>

          {/* Colonna 3 */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold">Vieni a trovarci</h6>
            <ul className="list-unstyled">
              <li>Via Sammartino, 75</li>
              <li>Trani, 76121 - BT</li>
            </ul>
          </div>

          {/* Colonna 4: Social */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
            <h6 className="text-uppercase fw-bold">Seguici</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-white">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="text-center pt-3 border-top mt-4"
        style={{ fontSize: "0.9rem" }}
      >
        © 2025 Team 7 • Progetto educativo LEGO
      </div>
    </footer>
  );
}
