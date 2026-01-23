import { motion } from "framer-motion";
import { useMemo } from "react";

const lanterns = [
  "/src/assets/images/ramdan1.png",
  "/src/assets/images/ramdan2.png",
  "/src/assets/images/ramdan1.png",
];

const RamadanDecor = () => {

     const stars = useMemo(() => {
    return Array.from({ length: 70 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 2 + Math.random() * 3,
    }));
  }, []);
  return (
    <>
      {/* 🌙 الهلال
      <motion.img
        src="/src/assets/images/hlal.jpg"
        className="absolute top-10 right-10 w-40 opacity-90 pointer-events-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      /> */}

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
          src="/src/assets/images/star.png"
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
