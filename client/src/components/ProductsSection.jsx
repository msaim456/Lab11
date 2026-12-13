import { ProductCard } from './ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Lifestyle'];

export function ProductsSection({
  products,
  loading,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}) {
  return (
    <section id="productsSection" className="mb-5 py-3">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1">Featured Products</h2>
          <p className="text-muted mb-0">
            Find the perfect items tailored for you
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`btn btn-sm rounded-pill px-3 ${
                  isActive ? 'btn-primary active' : 'btn-outline-secondary'
                }`}
                onClick={() => onSelectCategory(category)}
              >
                {category === 'All' ? 'All Items' : category}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading products...</span>
          </div>
          <p className="text-muted mt-3 mb-0">Loading catalog...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-search fs-1 text-muted" />
          <h4 className="mt-3">No products found</h4>
          <p className="text-muted">
            Try adjusting your search terms or filters.
          </p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
