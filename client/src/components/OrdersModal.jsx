import { useEffect, useState } from 'react';
import { fetchOrders } from '../api/storeApi';
import { Modal } from './Modal';

export function OrdersModal({ isOpen, onClose, onError }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setLoading(true);
    fetchOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(data);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          onError(error.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, onError]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Order History"
      icon="bi-box-seam"
      size="modal-lg"
    >
      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status" />
          <p className="text-muted mt-2 mb-0">Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-4">
          <i className="bi bi-inbox fs-1 text-muted" />
          <p className="text-muted mt-2 mb-0">No orders placed yet.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => (
            <div key={order.id} className="p-3 bg-light rounded-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <span className="fw-bold">Order #{order.id}</span>
                  <span className="text-muted small ms-2">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <span className="badge bg-success rounded-pill">
                  ${order.total.toFixed(2)}
                </span>
              </div>
              <p className="small text-muted mb-2">
                {order.customerName} ({order.customerEmail}) &bull;{' '}
                {order.address}, {order.city} {order.zipCode}
              </p>
              <ul className="list-unstyled small mb-0">
                {order.items.map((item) => (
                  <li key={item.productId}>
                    {item.quantity}x {item.name} — $
                    {(item.price * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
