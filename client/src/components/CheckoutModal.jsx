import { useEffect, useState } from 'react';
import { Modal } from './Modal';

const INITIAL_FORM = {
  customerName: '',
  customerEmail: '',
  address: '',
  city: '',
  zipCode: '',
  cardholderName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

export function CheckoutModal({
  isOpen,
  total,
  currentUser,
  onClose,
  onPlaceOrder,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser) {
      setForm((prev) => ({
        ...prev,
        customerName: prev.customerName || currentUser.name,
        customerEmail: prev.customerEmail || currentUser.email,
      }));
    }
  }, [isOpen, currentUser]);

  const updateField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const ok = await onPlaceOrder({
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        zipCode: form.zipCode.trim(),
      });
      if (ok) {
        setForm(INITIAL_FORM);
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Checkout"
      icon="bi-credit-card"
      size="modal-lg"
    >
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-12">
            <h6 className="fw-bold border-bottom pb-2">1. Delivery Address</h6>
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">Full Name</label>
            <input
              type="text"
              className="form-control"
              required
              minLength={2}
              placeholder="John Doe"
              value={form.customerName}
              onChange={updateField('customerName')}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">Email</label>
            <input
              type="email"
              className="form-control"
              required
              placeholder="john@example.com"
              value={form.customerEmail}
              onChange={updateField('customerEmail')}
            />
          </div>
          <div className="col-12">
            <label className="form-label small text-muted">Street Address</label>
            <input
              type="text"
              className="form-control"
              required
              minLength={4}
              placeholder="123 Main Street, Apt 4B"
              value={form.address}
              onChange={updateField('address')}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">City</label>
            <input
              type="text"
              className="form-control"
              required
              minLength={2}
              placeholder="New York"
              value={form.city}
              onChange={updateField('city')}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted">Zip Code</label>
            <input
              type="text"
              className="form-control"
              required
              minLength={3}
              placeholder="10001"
              value={form.zipCode}
              onChange={updateField('zipCode')}
            />
          </div>

          <div className="col-12 mt-4">
            <h6 className="fw-bold border-bottom pb-2">2. Payment Method</h6>
          </div>
          <div className="col-12">
            <label className="form-label small text-muted">
              Cardholder Name
            </label>
            <input
              type="text"
              className="form-control"
              required
              placeholder="John Doe"
              value={form.cardholderName}
              onChange={updateField('cardholderName')}
            />
          </div>
          <div className="col-md-8">
            <label className="form-label small text-muted">Card Number</label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-credit-card" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="4532 •••• •••• 8892"
                maxLength={19}
                required
                value={form.cardNumber}
                onChange={updateField('cardNumber')}
              />
            </div>
          </div>
          <div className="col-md-2 col-6">
            <label className="form-label small text-muted">Expiry</label>
            <input
              type="text"
              className="form-control"
              placeholder="MM/YY"
              required
              value={form.expiry}
              onChange={updateField('expiry')}
            />
          </div>
          <div className="col-md-2 col-6">
            <label className="form-label small text-muted">CVV</label>
            <input
              type="password"
              className="form-control"
              placeholder="123"
              maxLength={4}
              required
              value={form.cvv}
              onChange={updateField('cvv')}
            />
          </div>
        </div>

        <div className="bg-light p-3 rounded-3 my-4">
          <div className="d-flex justify-content-between fw-bold fs-5">
            <span>Total Amount to Pay:</span>
            <span className="text-primary">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-secondary rounded-pill"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-success rounded-pill px-4"
            disabled={submitting}
          >
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
