import { useCart } from '../context/CartContext';
import './Toast.css';

const Toast = () => {
  const { toast, setToast } = useCart();

  if (!toast) return null;

  const icons = {
    success: '✅',
    info: 'ℹ️',
    error: '❌',
  };

  return (
    <div className="toast-container">
      <div className={`toast ${toast.type}`}>
        <span className="toast-icon">{icons[toast.type] || icons.success}</span>
        <span className="toast-message">{toast.message}</span>
        <button className="toast-close" onClick={() => setToast(null)}>
          ✕
        </button>
      </div>
    </div>
  );
};

export default Toast;
