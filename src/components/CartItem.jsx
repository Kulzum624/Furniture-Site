import { formatPrice, generateAmountOptions } from '../services/api';
import { useCart } from '../context/CartContext';

const CartItem = ({ cartItem }) => {
  const { cart, setCart } = useCart();

  const { cartID, title, price, image, amount, company, productColor } = cartItem;

  const removeItemFromTheCart = () => {
    const item = cart.cartItems.find((i) => i.cartID === cartID);
    const newCartItems = cart.cartItems.filter((i) => i.cartID !== cartID);
    
    const newNumItemsInCart = cart.numItemsInCart - item.amount;
    const newCartTotal = cart.cartTotal - item.price * item.amount;
    const newTax = newCartTotal * 0.1;
    const newOrderTotal = newCartTotal + newTax + cart.shipping;

    setCart({
      ...cart,
      cartItems: newCartItems,
      numItemsInCart: newNumItemsInCart,
      cartTotal: newCartTotal,
      tax: newTax,
      orderTotal: newOrderTotal,
    });
  };

  const handleAmount = (e) => {
    const newAmount = parseInt(e.target.value);
    const item = cart.cartItems.find((i) => i.cartID === cartID);
    const amountDifference = newAmount - item.amount;

    const newCartItems = cart.cartItems.map((i) => {
      if (i.cartID === cartID) {
        return { ...i, amount: newAmount };
      }
      return i;
    });

    const newNumItemsInCart = cart.numItemsInCart + amountDifference;
    const newCartTotal = cart.cartTotal + item.price * amountDifference;
    const newTax = newCartTotal * 0.1;
    const newOrderTotal = newCartTotal + newTax + cart.shipping;

    setCart({
      ...cart,
      cartItems: newCartItems,
      numItemsInCart: newNumItemsInCart,
      cartTotal: newCartTotal,
      tax: newTax,
      orderTotal: newOrderTotal,
    });
  };

  return (
    <article
      className='mb-12 flex flex-col gap-y-4 sm:flex-row flex-wrap border-b border-base-300 pb-6 last:border-b-0'
    >
      <img
        src={image}
        alt={title}
        className='h-24 w-24 rounded-lg sm:h-32 sm:w-32 object-cover'
      />
      <div className='sm:ml-16 sm:w-48'>
        <h3 className='capitalize font-medium'>{title}</h3>
        <h4 className='mt-2 capitalize text-sm text-neutral-content'>
          {company}
        </h4>
        <p className='mt-4 text-sm capitalize flex items-center gap-x-2'>
          color :
          <span
            className='badge badge-sm'
            style={{ backgroundColor: productColor }}
          ></span>
        </p>
      </div>
      <div className='sm:ml-12'>
        <div className='form-control max-w-xs'>
          <label htmlFor='amount' className='label p-0'>
            <span className='label-text'>Amount</span>
          </label>
          <select
            name='amount'
            id='amount'
            className='mt-2 select select-base select-bordered select-xs'
            value={amount}
            onChange={handleAmount}
          >
            {generateAmountOptions(amount + 5)}
          </select>
        </div>
        <button
          className='mt-2 link link-primary link-hover text-sm'
          onClick={removeItemFromTheCart}
        >
          remove
        </button>
      </div>
      <p className='font-medium sm:ml-auto'>{formatPrice(price)}</p>
    </article>
  );
};
export default CartItem;
