import { Form, useNavigate } from 'react-router-dom';
import FormInput from '../ui/FormInput';
import SubmitBtn from '../ui/SubmitBtn';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import { formatPrice } from '../services/api';

const CheckoutForm = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const address = formData.get('address');

    if (!name || !address) {
      toast.error('Please provide name and address');
      return;
    }

    const order = {
      id: Date.now().toString(),
      name,
      address,
      orderTotal: formatPrice(cart.orderTotal),
      cartItems: cart.cartItems,
      numItemsInCart: cart.numItemsInCart,
      createdAt: new Date().toLocaleDateString(),
    };

    const existingOrders = JSON.parse(localStorage.getItem('orders')) || [];
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    clearCart();
    toast.success('order placed successfully');
    navigate('/orders');
  };

  return (
    <Form onSubmit={handleSubmit} className='flex flex-col gap-y-4'>
      <h4 className='font-medium text-xl capitalize'>shipping information</h4>
      <FormInput label='first name' name='name' type='text' />
      <FormInput label='address' name='address' type='text' />
      <div className='mt-4'>
        <SubmitBtn text='place your order' />
      </div>
    </Form>
  );
};
export default CheckoutForm;
