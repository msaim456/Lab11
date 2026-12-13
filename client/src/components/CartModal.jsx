import { Modal } from './Modal';

export function CartModal({
  isOpen,
  cart,
  subtotal,
  tax,
  total,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) {
  const footer = (
    <>
      <button
        type="button"
        className="btn btn-outline-danger rounded-pill me-auto"
        disabled={cart.length === 0}
        onClick={onClearCart}
      >
        <i className="bi bi-trash me-1" /> Clear Cart
      </button>
      <button
        type="button"
        className="btn btn-secondary rounded-pill"
        onClick={onClose}
      >
        Continue Shopping
      </button>
      <button
        type="button"
        className="btn btn-primary rounded-pill px-4"
        disabled={cart.length === 0}
        onClick={onProceedToCheckout}
      >
        Checkout <i className="bi bi-arrow-right ms-1" />
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Your Shopping Cart"
      icon="bi-cart3"
      size="modal-lg"
      footer={footer}
    >
      <div className="mb-4">
        {cart.length === 0 ? (
          <div className="text-center py-4">
            <i className="bi bi-cart-x fs-1 text-muted" />
            <p className="text-muted mt-2 mb-0">Your cart is empty.</p>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between p-2 mb-2 bg-light rounded-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded"
                  style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                />
                <div>
                  <h6
                    className="mb-0 fw-semibold text-truncate"
                    style={{ maxWidth: '200px' }}
                  >
                    {item.name}
                  </h6>
                  <span className="small text-muted">
                    ${item.price.toFixed(2)} each
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div className="btn-group btn-group-sm" role="group">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => onUpdateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span className="btn btn-light disabled px-3 fw-bold text-dark">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => onUpdateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
                <span
                  className="fw-bold ms-2"
                  style={{ minWidth: '70px', textAlign: 'right' }}
                >
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  type="button"
                  className="btn btn-link text-danger p-0 ms-2"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => onRemoveItem(item.id)}
                >
                  <i className="bi bi-trash" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="bg-light p-3 rounded-3">
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Subtotal</span>
            <span className="fw-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Estimated Tax (8%)</span>
            <span className="fw-semibold">${tax.toFixed(2)}</span>
          </div>
          <hr className="my-2" />
          <div className="d-flex justify-content-between fs-5 fw-bold">
            <span>Total</span>
            <span className="text-primary">${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </Modal>
  );
}
