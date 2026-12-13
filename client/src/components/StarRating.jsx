export function StarRating({ rating }) {
  return (
    <div className="star-rating small">
      {[1, 2, 3, 4, 5].map((star) => {
        if (star <= Math.floor(rating)) {
          return <i key={star} className="bi bi-star-fill" />;
        }
        if (star - rating < 1) {
          return <i key={star} className="bi bi-star-half" />;
        }
        return <i key={star} className="bi bi-star" />;
      })}
    </div>
  );
}
