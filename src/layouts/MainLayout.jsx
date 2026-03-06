import { Outlet } from 'react-router-dom';
import { Header, Navbar } from '../components';

const MainLayout = () => {
  return (
    <>
      <Header />
      <Navbar />
      <main className="align-element py-20">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
