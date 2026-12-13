import { useEffect, useState } from 'react';
import { Modal } from './Modal';

export function AddReviewModal({ isOpen, currentUser, onClose, onSubmitReview }) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser?.name && !author) {
      setAuthor(currentUser.name);
    }
  }, [isOpen, currentUser, author]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const ok = await onSubmitReview({
        author: author.trim(),
        rating: Number(rating),
        comment: comment.trim(),
      });
      if (ok) {
        setAuthor('');
        setRating('5');
        setComment('');
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Leave a Review">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small text-muted">Your Name</label>
          <input
            type="text"
            className="form-control"
            required
            minLength={2}
            maxLength={80}
            placeholder="Alex Johnson"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted">Rating</label>
          <select
            className="form-select"
            required
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">★★★★★ (5/5)</option>
            <option value="4">★★★★☆ (4/5)</option>
            <option value="3">★★★☆☆ (3/5)</option>
            <option value="2">★★☆☆☆ (2/5)</option>
            <option value="1">★☆☆☆☆ (1/5)</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted">Your Feedback</label>
          <textarea
            className="form-control"
            rows="3"
            required
            minLength={3}
            maxLength={1000}
            placeholder="Write your review here..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary rounded-pill w-100 py-2"
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </Modal>
  );
}
