// import React from "react";
// import QRGenerator from "../components/QRGenerator";
// import Navbar from "../components/Navbar";
// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <>
//       <Navbar />

//       {/* Background */}
//       <div
//         className="min-h-screen bg-cover bg-center flex justify-center items-center px-4 relative overflow-hidden"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1600&q=80')",
//         }}
//       >
//         {/* 🔥 Big Transparent 3D Food Floating – Behind QR */}
//         <motion.img
//           src="https://png.pngtree.com/png-clipart/20230920/original/pngtree-hot-and-cheesy-3d-pizza-render-png-image_12813182.png"
//           className="absolute w-96 opacity-20 pointer-events-none"
//           initial={{ x: -200, y: -150, rotate: 0 }}
//           animate={{ x: -120, y: -80, rotate: 360 }}
//           transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
//         />

//         <motion.img
//           src="https://png.pngtree.com/png-clipart/20231018/original/pngtree-juicy-burgers-3d-rendering-png-image_13137036.png"
//           className="absolute w-72 opacity-20 pointer-events-none"
//           initial={{ x: 300, y: 250, rotate: 0 }}
//           animate={{ x: 220, y: 200, rotate: -360 }}
//           transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
//         />

//         {/* Glass Card */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9 }}
//           className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10 max-w-6xl w-full flex flex-col md:flex-row gap-12 relative z-10"
//         >
//           {/* LEFT CONTENT */}
//           <div className="flex-1 text-white">
//             <motion.h1
//               initial={{ opacity: 0, x: -60 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.7 }}
//               className="text-5xl font-bold drop-shadow-xl"
//             >
//               Scan • Order • Enjoy 🍽️
//             </motion.h1>

//             <motion.p
//               initial={{ opacity: 0, x: -60 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.2, duration: 0.7 }}
//               className="mt-4 text-lg text-white/80"
//             >
//               Scan the QR code and explore our delicious dishes instantly!
//             </motion.p>

//             {/* Menu Button */}
//             <motion.a
//               whileHover={{ scale: 1.05, rotate: -1 }}
//               whileTap={{ scale: 0.95 }}
//               href="/menu"
//               className="inline-block mt-6 px-7 py-3 bg-red-500 text-white font-semibold rounded-full shadow-xl shadow-red-900/40"
//             >
//               Open Menu
//             </motion.a>

//             {/* 3D Food Row — Draggable */}
//             <div className="flex gap-6 mt-10">
//               {/* 3D Pizza */}
//               <motion.img
//                 src="https://png.pngtree.com/png-clipart/20230920/original/pngtree-hot-and-cheesy-3d-pizza-render-png-image_12813182.png"
//                 className="w-32 cursor-pointer"
//                 drag
//                 dragElastic={0.16}
//                 whileHover={{ rotate: 15, scale: 1.2 }}
//                 whileTap={{ scale: 0.9 }}
//                 transition={{ type: "spring", stiffness: 200 }}
//               />

//               {/* 3D Burger */}
//               <motion.img
//                 src="https://png.pngtree.com/png-clipart/20231018/original/pngtree-juicy-burgers-3d-rendering-png-image_13137036.png"
//                 className="w-32 cursor-pointer"
//                 drag
//                 dragElastic={0.16}
//                 whileHover={{ rotate: -15, scale: 1.2 }}
//                 whileTap={{ scale: 0.9 }}
//                 transition={{ type: "spring", stiffness: 200 }}
//               />

//               {/* 3D Chicken */}
//               <motion.img
//                 src="https://png.pngtree.com/png-clipart/20230920/original/pngtree-fried-chicken-3d-render-png-image_12813193.png"
//                 className="w-32 cursor-pointer"
//                 drag
//                 dragElastic={0.16}
//                 whileHover={{ rotate: 10, scale: 1.2 }}
//                 whileTap={{ scale: 0.9 }}
//                 transition={{ type: "spring", stiffness: 200 }}
//               />
//             </div>
//           </div>

//           {/* QR CODE */}
//           <motion.div
//             initial={{ scale: 0.7, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             className="bg-white/80 p-6 rounded-2xl shadow-xl"
//           >
//             <QRGenerator />
//           </motion.div>
//         </motion.div>
//       </div>
//     </>
//   );
// }
import React from "react";
import QRGenerator from "../components/QRGenerator";
import { motion } from "framer-motion";

export default function Home() {
  const bgFoods = [
    {
      src: "pizza.png",
      style: { width: "25vw", maxWidth: "250px", top: "10%", left: "15%" },
      rotate: 360,
      duration: 35,
    },
    {
      src: "burgur.png",
      style: { width: "22vw", maxWidth: "230px", top: "12%", right: "15%" },
      rotate: -360,
      duration: 40,
    },
    {
      src: "burgur.png",
      style: { width: "20vw", maxWidth: "200px", bottom: "10%", left: "12%" },
      rotate: 360,
      duration: 45,
    },
    {
      src: "a.png",
      style: { width: "21vw", maxWidth: "220px", bottom: "12%", right: "12%" },
      rotate: -360,
      duration: 50,
    },
  ];

  return (
    <>
      {/* GLASSMORPHIC NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white drop-shadow-lg"
          >
            QRMenu
          </motion.h1>

          <div className="flex gap-6 text-white font-semibold">
            {["Home", "Menu", "Admin"].map((item) => (
              <motion.a
                key={item}
                href={`/${item.toLowerCase()}`}
                whileHover={{ scale: 1.12, color: "#ffcc70" }}
                whileTap={{ scale: 0.9 }}
                className="cursor-pointer transition-all"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <div
        className="min-h-screen flex justify-center items-center px-4 relative overflow-hidden pt-32"
        style={{
          background:
            "linear-gradient(135deg, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)",
        }}
      >
        {/* BACKGROUND FOOD IMAGES */}
        {bgFoods.map((item, idx) => (
          <motion.img
            key={idx}
            src={item.src}
            alt="food-bg"
            style={{
              position: "absolute",
              ...item.style,
              height: "auto",
              opacity: 0.7, // thoda aur clearly dikhe
              zIndex: 0,
            }}
            initial={{ rotate: 0 }}
            animate={{ rotate: item.rotate }}
            transition={{
              repeat: Infinity,
              duration: item.duration,
              ease: "linear",
            }}
          />
        ))}

        {/* QR CARD - GLASS + NEON */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="backdrop-blur-xl bg-white/5 border border-white/20 shadow-2xl rounded-3xl p-6 w-full md:w-[360px] flex flex-col gap-4 relative z-10"
          style={{
            boxShadow:
              "0 0 20px 5px rgba(255,255,255,0.1), 0 0 60px 15px rgba(255,140,0,0.25)",
          }}
        >
          {/* RESTAURANT NAME - NEON */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: [0.8, 1, 0.9, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xl md:text-2xl font-extrabold text-center text-white uppercase"
            style={{
              textShadow:
                "0 0 5px #fff, 0 0 10px #ffcc70, 0 0 20px #ff7f50, 0 0 30px #ff4500, 0 0 40px #ff4500",
            }}
          >
            My Awesome Restaurant
          </motion.h2>

          {/* CARD TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-2xl md:text-3xl font-bold text-white text-center"
            style={{
              textShadow: "0 0 5px #fff, 0 0 10px #ffcc70, 0 0 20px #ff7f50",
            }}
          >
            Scan • Order • Enjoy 🍽️
          </motion.h1>

          {/* QR */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-black/0 rounded-2xl shadow-xl flex justify-center items-center p-4"
          >
            <QRGenerator />
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
