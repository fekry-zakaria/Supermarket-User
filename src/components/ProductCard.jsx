import { useCart } from "../context/CartContext";
import { doc, runTransaction } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useState } from "react";
import { onSnapshot } from "firebase/firestore";
import { useEffect } from "react";
import Swal from "sweetalert2";
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
const [loading, setLoading] = useState(false);
const [quantity, setQuantity] = useState(product.quantity);

  const inStock =quantity  > 0;
const handleAddToCart = async () => {
  const productRef = doc(db, "products", product.id);

  try {
    setLoading(true);
    let updatedQuantity = 0;

    await runTransaction(db, async (transaction) => {
      const productSnap = await transaction.get(productRef);

      if (!productSnap.exists()) {
        throw new Error("Product not found");
      }

      const currentQuantity = productSnap.data().quantity;

      if (currentQuantity <= 0) {
        throw new Error("Out of stock");
      }

      updatedQuantity = currentQuantity - 1;

      transaction.update(productRef, {
        quantity: updatedQuantity,
      });
    });

    // ✅ ضيف المنتج بعد نجاح الخصم
 
    addToCart(product);

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "المنتج خلص 😢",
      confirmButtonColor: "#fbbf24",
    });
    console.log(error.message);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  const productRef = doc(db, "products", product.id);

  const unsubscribe = onSnapshot(productRef, (docSnap) => {
    if (docSnap.exists()) {
      setQuantity(docSnap.data().quantity);
    }
  });

  return () => unsubscribe();
}, [product.id]);
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {!inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">
              غير متاح
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>

        <p className="text-2xl font-bold text-gray-600 mb-1">
           {product.price.toLocaleString('ar-EG', { minimumFractionDigits: 0 })} ج.م

        </p>

        <p className="text-sm text-gray-500 mb-3">
          الكمية المتاحة: {quantity}
        </p>

        <div className="flex items-center justify-between">
          <span
            className={`text-sm font-medium ${
              inStock ? "text-green-600" : "text-red-600"
            }`}
          >
            {inStock ? "متوفر" : "غير متاح"}
          </span>
<button
  onClick={handleAddToCart}
  disabled={!inStock || loading}
  className={`px-4 py-2 rounded-md ${
    inStock && !loading
      ? "bg-orange-500 hover:bg-orange-600 text-white"
      : "bg-gray-300 text-gray-500 cursor-not-allowed"
  }`}
>
  {loading ?<div className="flex flex-row gap-2">
  <div className="w-4 h-4 rounded-full bg-orange-500 animate-bounce"></div>
  <div className="w-4 h-4 rounded-full bg-orange-500 animate-bounce [animation-delay:-.3s]"></div>
  <div className="w-4 h-4 rounded-full bg-orange-500 animate-bounce [animation-delay:-.5s]"></div>
</div>: "إضافة للسلة"}
</button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
