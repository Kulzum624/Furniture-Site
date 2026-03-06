import SectionTitle from '../ui/SectionTitle';
import OrdersList from '../components/OrdersList';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState, useEffect } from 'react';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(savedOrders);
  }, []);

  if (!user) {
    toast.warn('You must be logged in to view orders');
    return <Navigate to='/login' />;
  }

  if (orders.length === 0) {
    return <SectionTitle text='please make an order' />;
  }

  return (
    <>
      <SectionTitle text='Your Orders' />
      <OrdersList orders={orders} />
    </>
  );
};
export default Orders;
