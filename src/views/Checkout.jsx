import CheckoutForm from '../components/CheckoutForm';
import CartTotals from '../components/CartTotals';
import SectionTitle from '../ui/SectionTitle';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cart } = useCart();
  const { user } = useAuth();
  
  if (!user) {
    toast.warn('You must be logged in to checkout');
    return <Navigate to='/login' />;
  }

  if (cart.cartTotal === 0) {
    return <SectionTitle text='Your cart is empty' />;
  }
  
  return (
    <>
      <SectionTitle text='place your order' />
      <div className='mt-8 grid gap-8 md:grid-cols-2 items-start'>
        <CheckoutForm />
        <CartTotals />
      </div>
    </>
  );
};
export default Checkout;
