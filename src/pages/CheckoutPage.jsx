import { useCart } from '../context/CartContext';
import { Navigate } from 'react-router-dom';
import CheckoutForm from '../components/CheckoutForm';

const CheckoutPage = () => {
  const { cartItems } = useCart();

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div>
      <CheckoutForm />
    </div>
  );
};

export default CheckoutPage;

