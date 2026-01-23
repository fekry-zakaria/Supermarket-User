import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";

/* Spinner صغير */
const Spinner = () => (
  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
);

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();
   
  const [loadingItemId, setLoadingItemId] = useState(null);
  const [loadingType, setLoadingType] = useState(null);

  /* تعديل الكمية */
  const handleQuantity = async (id, newQty, type) => {
    setLoadingItemId(id);
    setLoadingType(type);
    await updateQuantity(id, newQty);
    setLoadingItemId(null);
    setLoadingType(null);
  };

  /* حذف المنتج */
  const handleDelete = async (id) => {
    setLoadingItemId(id);
    setLoadingType("delete");
    await removeFromCart(id);
    setLoadingItemId(null);
    setLoadingType(null);
  };

  /* السلة فاضية */
  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-10 mt-15">
        <p className="text-gray-600 text-xl mb-6">🛒 سلة المشتريات فارغة</p>
        <Link
          to="/"
          className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
        >
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        سلة المشتريات
      </h2>

      {/* المنتجات */}
      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm p-4 md:p-6
                       flex flex-col md:flex-row md:items-center gap-6"
          >
            {/* الصورة */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full md:w-28 h-40 md:h-28 object-cover rounded-lg"
            />

            {/* الاسم والسعر */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                {item.name}
              </h3>
              <p className="text-gray-500 mt-1">
                السعر: {item.price.toLocaleString("ar-EG")} ج.م
              </p>
            </div>

            {/* التحكم في الكمية */}
            <div className="flex items-center justify-between md:justify-center gap-4">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button
                  disabled={loadingItemId === item.id}
                  onClick={() =>
                    handleQuantity(item.id, item.quantity - 1, "dec")
                  }
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  {loadingItemId === item.id &&
                  loadingType === "dec" ? (
                    <Spinner />
                  ) : (
                    "−"
                  )}
                </button>

                <span className="px-4 py-2 font-semibold">
                  {item.quantity}
                </span>

                <button
                  disabled={loadingItemId === item.id}
                  onClick={() =>
                    handleQuantity(item.id, item.quantity + 1, "inc")
                  }
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                >
                  {loadingItemId === item.id &&
                  loadingType === "inc" ? (
                    <Spinner />
                  ) : (
                    "+"
                  )}
                </button>
              </div>

              {/* حذف */}
              <button
                disabled={loadingItemId === item.id}
                onClick={() => handleDelete(item.id)}
                className="w-10 h-10 flex items-center justify-center
                           rounded-lg bg-orange-500 text-white
                           hover:bg-orange-600 disabled:opacity-50 transition"
              >
                {loadingItemId === item.id &&
                loadingType === "delete" ? (
                  <Spinner />
                ) : (
                  <FaTrashAlt />
                )}
              </button>
            </div>

            {/* إجمالي المنتج */}
            <div className="text-right md:text-center">
              <p className="text-sm text-gray-500">الإجمالي</p>
              <p className="text-lg font-bold text-gray-900">
                {(item.price * item.quantity).toLocaleString("ar-EG")} ج.م
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* الإجمالي النهائي */}
      <div className="mt-10 bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-semibold text-gray-700">
            الإجمالي الكلي
          </span>
          <span className="text-2xl font-bold text-gray-800">
            {getTotalPrice().toLocaleString("ar-EG")} ج.م
          </span>
        </div>

        <Link
          to="/checkout"
          className="block w-full text-center py-4
                     bg-orange-500 text-white rounded-lg
                     hover:bg-orange-600 transition font-semibold text-lg"
        >
          إتمام الشراء
        </Link>
      </div>
    </div>
  );
};

export default Cart;
