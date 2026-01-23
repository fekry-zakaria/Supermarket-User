import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";
import OfferCard from "../components/offerCard";
import RamadanDecor from "../components/RamadanDecor";

const OffersPage = () => {
  const [offers, setOffers] = useState([]);
  const [category, setCategory] = useState("الكل");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "offers"), (snap) => {
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOffers(data);
    });

    return () => unsub();
  }, []);

  const filteredOffers =
    category === "الكل"
      ? offers
      : offers.filter(o => o.category === category);

  return (

    <>
      <div className="relative min-h-screen pt-28 bg-gradient-to-b from-[#0b1c2d] via-[#102a44] to-[#081421] overflow-hidden">
      
      {/* الزينة */}
      <RamadanDecor />

      {/* المحتوى */}
      <div className="relative z-10 p-6">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 drop-shadow-lg">
            عروض رمضان
          </h1>
          <p className="text-gray-200 mt-3 text-lg">
            أقوى الخصومات في الشهر الكريم
          </p>
        </div>

        {/* هنا الفلتر + الكروت بتوعك */}


        
    <div className="p-6  ">
      {/* فلتر */}
      <div className="mb-6 flex gap-3 flex-wrap ">
        {["الكل", "المواد الغذائية", "الاجهزة الكهربائية", "ادوات المنزل", "اكسسوارات الموبايل"].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium transition cursor-pointer ${
  category === cat
    ? "bg-yellow-400 text-[#0b1c2d] shadow-lg"
    : "bg-white/10 text-white hover:bg-white/20"
}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* العروض */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filteredOffers.map(offer => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </div>
      </div>
    </div>
    
    
  
  </>  );
};

export default OffersPage;
