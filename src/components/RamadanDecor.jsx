import { motion } from "framer-motion";
import { useMemo } from "react";
import starIcon from "../assets/images/star.png"
import ramdan1 from "../assets/images/ramdan1.png"
import ramdan2 from "../assets/images/ramdan2.png"
const lanterns = [
  ramdan1,
  ramdan2,
  ramdan1,
];

const RamadanDecor = () => {

     const stars = useMemo(() => {
    return Array.from({ length: 90 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 2 + Math.random() * 3,
    }));
  }, []);
  return (
    <>
      

      {/* 🪔 الفوانيس */}
      <div className="absolute top-0 left-0 w-full flex justify-around pointer-events-none">
        {lanterns.map((src, i) => (
          <motion.img
            key={i}
            src={src}
            className="w-24 md:w-28"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ✨ نجوم */}
   <div className="absolute inset-0 w-full h-full pointer-events-none">
      {stars.map((star, i) => (
        <motion.img
          key={i}
          src={starIcon}
          className="absolute w-3 opacity-70"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
    </>
  );
};

export default RamadanDecor;
