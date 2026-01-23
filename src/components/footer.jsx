
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* اللوجو + وصف */}
        <div>
          <h2 className="text-xl font-bold text-white mb-2">
            مؤسسة البيان
          </h2>
          <p className="text-sm leading-relaxed">
            سوبر ماركت متكامل يوفر جميع المنتجات والخدمات
            بأفضل الأسعار وجودة مضمونة.
          </p>
        </div>

        {/* روابط */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            روابط سريعة
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">الرئيسية</li>
          
         
            <li className="hover:text-white cursor-pointer">تواصل معنا</li>
          </ul>
        </div>

        {/* الحساب */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            حسابك
          </h3>
          <ul className="space-y-2 text-sm">
         
            <li className="hover:text-white cursor-pointer">سلة المشتريات</li>
            <li className="hover:text-white cursor-pointer">طلباتي</li>
          </ul>
        </div>

        {/* تواصل */}
        
<div>
  <h3 className="text-lg font-semibold text-white mb-3">
    تواصل معنا
  </h3>

  <div className="flex items-center gap-2 text-sm mb-2">
    <FaMapMarkerAlt className="text-orange-500" />
    <span>الشلاتين – مصر</span>
  </div>

  <div className="flex items-center gap-2 text-sm mb-2">
    <FaPhoneAlt className="text-orange-500" />
    <span>01067103947</span>
  </div>

  <div className="flex items-center gap-2 text-sm">
    <FaEnvelope className="text-orange-500" />
    <span>info@albayan-market.com</span>
  </div>
</div>


      </div>

      {/* حقوق */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} مؤسسة البيان – جميع الحقوق محفوظة
      </div>
    </footer>
  );
};

export default Footer;
