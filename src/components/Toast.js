import React, { useEffect } from 'react';
import './Toast.css';

const Toast = ({ message, onDone, duration = 2800 }) => {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(() => onDone?.(), duration);
    return () => window.clearTimeout(timer);
  }, [message, duration, onDone]);

  if (!message) return null;

  return (
    <div className="site-toast" role="status" aria-live="polite">
      {message}
    </div>
  );
};

export default Toast;
