import Hero from '../ui/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import { customFetch } from '../services/api';

const url = '/products?featured=true';

export const loader = async () => {
  const response = await customFetch(url);
  const products = response.data.data;
  return { products };
};

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
};
export default Home;
