import { useState } from 'react';
import { StarRating } from './StarRating';

const FALLBACK_IMAGE =
  'https://placehold.co/600x450/e2e8f0/475569?text=Product+Image';

export function ProductCard({ product, onAddToCart }) {
  const [imgSrc, setImgSrc] = useState(product.image);

  return (
    <div className="col">
      <div className="card h-100 product-card shadow-sm">
        <div className="product-img-wrapper">
          <span className="badge badge-category rounded-pill">
            {product.category}
          </span>
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={() => {
              if (imgSrc !== FALLBACK_IMAGE) {
                setImgSrc(FALLBACK_IMAGE);
              }
            }}
          />
        </div>
        <div className="card-body d-flex flex-column justify-content-between p-3">
          <div>
            <div className="d-flex align-items-center mb-1">
              <div className="me-2">
                <StarRating rating={product.rating} />
              </div>
              <span className="small text-muted fw-semibold">
                {product.rating}
              </span>
            </div>
            <h6 className="card-title fw-bold text-dark mb-2">{product.name}</h6>
          </div>
          <div className="d-flex align-items-center justify-content-between mt-3 pt-2 border-top">
            <span className="fs-5 fw-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <button
              type="button"
              className="btn btn-sm btn-primary rounded-pill px-3"
              onClick={() => onAddToCart(product)}
            >
              <i className="bi bi-cart-plus me-1" /> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
