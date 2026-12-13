import { useState } from 'react';

export function Navbar({
  searchQuery,
  onSearchChange,
  currentUser,
  cartCount,
  onOpenCart,
  onOpenLogin,
  onOpenSignup,
  onOpenOrders,
  onLogout,
}) {
  const [navExpanded, setNavExpanded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand fs-3 me-4" href="#">
          <i className="bi bi-bag-heart-fill text-primary me-2" />
          NovaStore
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          aria-expanded={navExpanded}
          aria-label="Toggle navigation"
          onClick={() => setNavExpanded((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${navExpanded ? 'show' : ''}`}>
          <form
            className="d-flex mx-auto my-2 my-lg-0 w-100"
            style={{ maxWidth: '450px' }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="input-group">
              <input
                type="search"
                className="form-control bg-light border-end-0 rounded-start-pill ps-3"
                placeholder="Search gadgets, fashion, shoes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="btn btn-light border-start-0 border-end-0 text-secondary"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                >
                  <i className="bi bi-x-lg" />
                </button>
              )}
              <button
                className="btn btn-light border-start-0 rounded-end-pill px-3 text-secondary"
                type="button"
                aria-label="Search"
              >
                <i className="bi bi-search" />
              </button>
            </div>
          </form>

          <ul className="navbar-nav ms-auto align-items-lg-center gap-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <a className="nav-link active fw-medium" href="#productsSection">
                Shop
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-medium" href="#reviewsSection">
                Reviews
              </a>
            </li>

            <li className="nav-item ms-lg-2">
              {currentUser ? (
                <div className="dropdown">
                  <button
                    className="btn btn-light rounded-pill dropdown-toggle d-flex align-items-center gap-2"
                    type="button"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((prev) => !prev)}
                  >
                    <i className="bi bi-person-circle text-primary fs-5" />
                    <span className="fw-semibold">{currentUser.name}</span>
                  </button>
                  <ul
                    className={`dropdown-menu dropdown-menu-end rounded-3 shadow-sm border-0 ${
                      dropdownOpen ? 'show' : ''
                    }`}
                  >
                    <li>
                      <button
                        type="button"
                        className="dropdown-item"
                        onClick={() => {
                          setDropdownOpen(false);
                          onOpenOrders();
                        }}
                      >
                        <i className="bi bi-box-seam me-2" />
                        My Orders
                      </button>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        type="button"
                        className="dropdown-item text-danger"
                        onClick={() => {
                          setDropdownOpen(false);
                          onLogout();
                        }}
                      >
                        <i className="bi bi-box-arrow-right me-2" />
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill px-3"
                    onClick={onOpenLogin}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary rounded-pill px-3"
                    onClick={onOpenSignup}
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </li>

            <li className="nav-item ms-lg-2">
              <button
                type="button"
                className="btn btn-outline-primary rounded-pill position-relative px-3"
                onClick={onOpenCart}
              >
                <i className="bi bi-cart3 me-1" /> Cart
                <span className="position-absolute top-0 start-100 badge rounded-pill bg-danger cart-badge">
                  {cartCount}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
