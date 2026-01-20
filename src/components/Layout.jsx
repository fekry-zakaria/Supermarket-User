import { Link, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Layout = () => {
  const { getCartItemsCount } = useCart();

  return (
<div className="bg-gradient-to-b from-red-100 to-blue-100 ">

      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-2xl font-bold text-blue-600">
             مؤسسة البيان
            </Link>
            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
             الرئيسية
              </Link>
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-blue-600 transition-colors"
              >
               السلة
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main >
        <Outlet />
      </main>
      </div>
  );
};

export default Layout;

