import { useCart } from '../context/CartContext';
import CartItem from './CartItem';

const CartItemsList = () => {
  const { cart } = useCart();
  const cartItems = cart.cartItems;
  return (
    <>
      {cartItems.map((item) => {
        return <CartItem key={item.cartID} cartItem={item} />;
      })}
    </>
  );
};
export default CartItemsList;
