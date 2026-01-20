import { useEffect, useState } from "react"; 
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

const CATEGORY_IMAGES = {
  "المواد الغذائية": "https://imgs.search.brave.com/Vp8hXxXZ35MRITe6K009Pop4XKsn8sHDikn2aEYPuQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YXJhYnNzdG9jay5j/b20vdXBsb2Fkcy9p/bWFnZXMvMzQwNzY1/L3RodW1ibmFpbC8x/NzQ0NTUxMTAydXgx/dTVra2lpcS0xNzQ0/NTUxMTQ4Nm4zOGQu/d2VicA",
  "اكسسوارات الموبايل": "https://imgs.search.brave.com/P7ASI6PJYc4Al8WQXaQzeLkQL9nsBVvGcGRMxg2ZDpQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9waXNj/ZXMuYmJ5c3RhdGlj/LmNvbS9pbWFnZTIv/QmVzdEJ1eV9VUy9k/YW0vUkVGLTI2OTY4/MDAtZXhwbG9yZS1w/b3dlcl9ERVItZjU3/YWUxNDQtYzMyMC00/OTI2LTkwMmMtNWQw/ZjQ3MWRlM2FlLmpw/Zw",
  "ادوات المنزل": "https://imgs.search.brave.com/cbZujbAIU42PS2Ymf88M7COzX4coT4sUnY5I0WRQ4nI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9iZXl0/bmFob21ld2FyZS5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjUvMDQvJUQ4JUE3/JUQ5JTgxJUQ4JUI2/JUQ5JTg0LSVEOCVB/NyVEOCVCNyVEOSU4/MiVEOSU4NS0lRDgl/QUQlRDklODQlRDkl/ODQtJUQ5JTgxJUQ5/JThBLSVEOSU4NSVE/OCVCNSVEOCVCMS0l/RDklODUlRDglQjkt/JUQ4JUE4JUQ5JThB/JUQ4JUFBJUQ5JTg2/JUQ4JUE3LSVEOSU4/NCVEOSU4NCVEOCVB/NyVEOCVBRiVEOSU4/OCVEOCVBNyVEOCVB/QS0lRDglQTclRDkl/ODQlRDklODUlRDkl/ODYlRDglQjIlRDkl/ODQlRDklOEElRDgl/QTktJUQ4JUI5JUQ4/JUIxJUQ5JTg4JUQ4/JUI2LSVEOSU4OCVE/OCVBRSVEOCVCNSVE/OSU4OCVEOSU4NSVE/OCVBNyVEOCVBQS00/NTB4MzQxLnBuZw",
  "الاجهزة الكهربائية": "https://imgs.search.brave.com/DkJr8xwGgZktIk_1AffPD2X59u0j0Sb70BcUoeZX2Mc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc3L2Y3/LzliLzc3Zjc5YjVj/NzFhNGEyNmU4YWNh/Y2ViYTNmMjU1MmVh/LmpwZw",
};

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); // ⬅️ هنا الloader

  useEffect(() => {
    const getCategories = async () => {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "products"));
      const cats = new Set();

      querySnapshot.forEach((doc) => {
        cats.add(doc.data().category);
      });

      setCategories([...cats]);
      setLoading(false);
    };

    getCategories();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 lg:py-30 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-6xl font-bold mb-6">اهلا بكم في مؤسسة البيان</h1>
        <p className="text-xl ">تسوق من خلال عدد كبير من المنتجات</p>
      </div>

      {loading ? (
        // ⬅️ Loader / Skeleton
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="max-w-sm p-4 border border-gray-200 rounded shadow animate-pulse md:p-6"
            >
              <div className="flex items-center justify-center h-48 mb-4 bg-gray-300 rounded"></div>
              <div className="h-2.5 bg-gray-600 rounded-full w-48 mb-4"></div>
              <div className="h-2 bg-gray-600 rounded-full mb-2.5"></div>
              <div className="h-2 bg-gray-600 rounded-full mb-2.5"></div>
              <div className="h-2 bg-gray-600 rounded-full"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition transform"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={CATEGORY_IMAGES[category] || "/images/default.jpg"}
                  alt={category}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <h2 className="text-2xl font-bold">{category}</h2>
                <p className="text-gray-500 mt-2">عرض المنتجات →</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
