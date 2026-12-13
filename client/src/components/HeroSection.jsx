export function HeroSection() {
  return (
    <header className="hero-section text-center text-lg-start mb-5">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-lg-7">
            <span className="badge bg-primary bg-opacity-25 text-white border border-primary px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-stars me-1" /> New Season Arrivals
            </span>
            <h1 className="display-4 fw-bold mb-3">
              Elevate Your Style &amp; Tech Essentials
            </h1>
            <p className="lead text-light text-opacity-75 mb-4">
              Discover curated high-quality products from tech gadgets to modern
              apparel, with fast shipping and 24/7 customer support.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
              <a
                href="#productsSection"
                className="btn btn-primary btn-lg rounded-pill px-4 shadow"
              >
                Explore Catalog
              </a>
              <a
                href="#reviewsSection"
                className="btn btn-outline-light btn-lg rounded-pill px-4"
              >
                See Customer Reviews
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
