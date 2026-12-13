export function ToastNotification({ toast, onDismiss }) {
  if (!toast) return null;

  const iconClass =
    toast.variant === 'error'
      ? 'bi-exclamation-circle-fill text-danger'
      : 'bi-check-circle-fill text-success';

  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      <div
        className="toast show align-items-center text-white bg-dark border-0 rounded-3 shadow"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center">
            <i className={`bi ${iconClass} fs-5 me-2`} />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            aria-label="Close"
            onClick={onDismiss}
          />
        </div>
      </div>
    </div>
  );
}
