import { StarRating } from './StarRating';

const FALLBACK_AVATAR = 'https://placehold.co/100/e2e8f0/475569?text=User';

export function ReviewsSection({ reviews, onOpenAddReview }) {
  return (
    <section id="reviewsSection" className="my-5 py-4 border-top">
      <div className="row align-items-center mb-4">
        <div className="col-md-8">
          <h2 className="fw-bold mb-1">What Our Customers Say</h2>
          <p className="text-muted">Real experiences from verified buyers</p>
        </div>
        <div className="col-md-4 text-md-end">
          <button
            type="button"
            className="btn btn-outline-primary rounded-pill"
            onClick={onOpenAddReview}
          >
            <i className="bi bi-pencil-square me-1" /> Write a Review
          </button>
        </div>
      </div>

      <div className="row g-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="col-md-4">
            <div className="card h-100 review-card p-4">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                    rev.author,
                  )}`}
                  className="avatar-img me-3"
                  alt={rev.author}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AVATAR;
                  }}
                />
                <div>
                  <h6 className="fw-bold mb-0">{rev.author}</h6>
                  <StarRating rating={rev.rating} />
                </div>
              </div>
              <p className="text-muted small mb-0">&ldquo;{rev.comment}&rdquo;</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
