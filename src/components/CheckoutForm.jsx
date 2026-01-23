import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
const CheckoutForm = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  // ✔️ تحقق من رقم التليفون
  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
  };

  // تحديث الفورم
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // إرسال الطلب على WhatsApp
  const sendOrderToWhatsApp = () => {
    const adminPhone = "201153404836"; // رقم الأدمن
    const message = `طلب جديد من ${formData.name || '---'}:
📞 الهاتف: ${formData.phone}
🏠 العنوان: ${formData.address}
🛒 المنتجات:
${cartItems.map(item => `- ${item.name} x${item.quantity}`).join("\n")}
💰 السعر الكلي: $${getTotalPrice().toFixed(2)}
`;

    const url = `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "الاسم مطلوب";
    if (!formData.phone.trim()) newErrors.phone = "رقم الهاتف مطلوب";
    else if (!validatePhone(formData.phone)) newErrors.phone = "رقم الهاتف غير صحيح";
    if (!formData.address.trim()) newErrors.address = "العنوان مطلوب";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (cartItems.length === 0) {
      Swal.fire({
        icon: "error",
        title: "لا يوجد منتجات في الكارت",
        confirmButtonColor: "#fbbf24",
      });
      return;
    }
// 1️⃣ إرسال الطلب على واتس
sendOrderToWhatsApp();

// 2️⃣ امسح تايمر الحجز
localStorage.removeItem("reservedAt");

// 3️⃣ تفريغ الكارت
clearCart();

// 4️⃣ الذهاب للصفحة الرئيسية
navigate("/");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-3xl mx-auto mt-6 lg:mt-15">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">الدفع</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">الاسم *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="ادخل الاسم"
          />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
              errors.phone ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="ادخل رقم الهاتف"
          />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">العنوان *</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={4}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
              errors.address ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="ادخل العنوان"
          ></textarea>
          {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address}</p>}
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-900">السعر الكلي:</span>
            <span className="text-xl font-bold text-gray-700">
              {getTotalPrice().toLocaleString("ar-EG", { minimumFractionDigits: 0 })} ج.م
            </span>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors font-medium"
          >

                إتمام الطلب

          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
