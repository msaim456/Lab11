import { useState } from 'react';
import { Modal } from './Modal';

export function LoginModal({ isOpen, onClose, onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({
      name: email.split('@')[0],
      email: email.trim(),
    });
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Welcome Back">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small text-muted">Email address</label>
          <input
            type="email"
            className="form-control"
            required
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted">Password</label>
          <input
            type="password"
            className="form-control"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary rounded-pill w-100 mt-2 py-2"
        >
          Log In
        </button>
      </form>
      <p className="text-center small text-muted mt-3 mb-0">
        Don&apos;t have an account?{' '}
        <button
          type="button"
          className="btn btn-link p-0 align-baseline text-primary text-decoration-none small"
          onClick={onSwitchToSignup}
        >
          Sign up
        </button>
      </p>
    </Modal>
  );
}

export function SignupModal({ isOpen, onClose, onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSignup({
      name: name.trim(),
      email: email.trim(),
    });
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Account">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small text-muted">Full Name</label>
          <input
            type="text"
            className="form-control"
            required
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted">Email address</label>
          <input
            type="email"
            className="form-control"
            required
            placeholder="jane@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted">Password</label>
          <input
            type="password"
            className="form-control"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary rounded-pill w-100 mt-2 py-2"
        >
          Sign Up
        </button>
      </form>
      <p className="text-center small text-muted mt-3 mb-0">
        Already have an account?{' '}
        <button
          type="button"
          className="btn btn-link p-0 align-baseline text-primary text-decoration-none small"
          onClick={onSwitchToLogin}
        >
          Log in
        </button>
      </p>
    </Modal>
  );
}
