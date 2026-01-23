import { useState, useEffect } from "react";
import { doc, onSnapshot, runTransaction } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useCart } from "../context/CartContext";
import Swal from "sweetalert2";
const OfferCard = ({ offer }) => {
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(offer.quantity);
  const [loading, setLoading] = useState(false);

  const inStock = quantity > 0;

  // 🔴 متابعة الكمية real-time
  useEffect(() => {
    const ref = doc(db, "offers", offer.id);
    const unsub = onSnapshot(ref, snap => {
      if (snap.exists()) setQuantity(snap.data().quantity);
    });

    return () => unsub();
  }, [offer.id]);

  // 🛒 add to cart + خصم من الستوك
  const handleAdd = async () => {
    const ref = doc(db, "offers", offer.id);

    try {
      setLoading(true);

      await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(ref);
        if (!snap.exists()) throw new Error("Not found");

        const currentQty = snap.data().quantity;
        if (currentQty <= 0) throw new Error("Out of stock");

        transaction.update(ref, {
          quantity: currentQty - 1,
        });
      });

      // أضف للسلة (بسعر العرض)
      addToCart({
        id: offer.id,
        name: offer.name,
        price: offer.newPrice,
        image: offer.image,
        isOffer: true,
      });

    } catch (err) {
  Swal.fire({
    icon: "error",
    title: "العرض خلص 😢",
    text: "الكمية انتهت، جرب منتج آخر",
    confirmButtonColor: "#fbbf24", // نفس لون الزر الأصفر
  });
}finally {
      setLoading(false);
    }
  };
const discountPercent =
  offer.discountPercent ??
  Math.round(
    ((offer.oldPrice - offer.newPrice) / offer.oldPrice) * 100
  );
  return (


    
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">

        
      
      {/* صورة */}
      <div className="relative h-48 bg-gray-200">
        <img
          src={offer.image}
          alt={offer.name}
          className="w-full h-full object-cover"
        />
{discountPercent > 0 && (
  <div className="absolute top-3 left-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
    -{offer.discountPercent}%
  </div>
)}
        {!inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              غير متاح
            </span>
          </div>
        )}
      </div>

      {/* المحتوى */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {offer.name}
        </h3>

        <p className="text-sm text-gray-500 mb-2">{offer.category}</p>

        {/* الأسعار */}
        <div className="flex gap-3 items-center mb-2">
          <span className="line-through text-gray-400 text-sm">
            {offer.oldPrice} ج.م
          </span>

          <span className="text-green-600 text-2xl font-bold">
            {offer.newPrice} ج.م
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-3">
          الكمية المتاحة: {quantity}
        </p>

        {/* الحالة + زر */}
        <div className="flex items-center justify-between">
          <span
            className={`text-sm font-bold ${
              inStock ? "text-green-600" : "text-red-600"
            }`}
          >
            {inStock ? "متوفر" : "غير متاح"}
          </span>

          <button
            onClick={handleAdd}
              disabled={!inStock || loading}
  className={`px-4 py-2 rounded-md ${
    inStock && !loading
      ? "bg-yellow-400 hover:bg-yellow-500 text-gray-950 cursor-pointer"
      : "bg-gray-300 text-gray-500 cursor-not-allowed"
  }`}
>
  {loading ?<div className="flex flex-row gap-2">
  <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce"></div>
  <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce [animation-delay:-.3s]"></div>
  <div className="w-4 h-4 rounded-full bg-yellow-400 animate-bounce [animation-delay:-.5s]"></div>
</div>: "إضافة للسلة"}
</button>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
