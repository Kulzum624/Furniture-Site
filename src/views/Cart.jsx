import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItemsList from '../components/CartItemsList';
import CartTotals from '../components/CartTotals';
import SectionTitle from '../ui/SectionTitle';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { user } = useAuth();
  const { cart } = useCart();
  const numItemsInCart = cart.numItemsInCart;

  if (numItemsInCart === 0) {
    return <SectionTitle text='Your cart is empty' />;
  }

  return (
    <>
      <SectionTitle text='Shopping Cart' />
      <div className='mt-8 grid gap-8 lg:grid-cols-12'>
        <div className='lg:col-span-8'>
          <CartItemsList />
        </div>
        <div className='lg:col-span-4 lg:pl-4'>
          <CartTotals />
          {user ? (
            <Link to='/checkout' className='btn btn-primary btn-block mt-8'>
              proceed to checkout
            </Link>
          ) : (
            <Link to='/login' className='btn btn-primary btn-block mt-8'>
              please login
            </Link>
          )}
        </div>
      </div>
    </>
  );
};
export default Cart;
