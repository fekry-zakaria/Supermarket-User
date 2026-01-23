import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import CategoryPage from '../pages/CategoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import NotFound from '../pages/NotFound';
import Footer from '../components/footer';
import OffersPage from '../pages/offerPage';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
          
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<NotFound />} />

        </Route>
 
        
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default AppRoutes;

