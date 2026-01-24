import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react"; // You can use lucide for the house icon

export default function ErrorPage() {
  return (
    <motion.div
      // Page Animation on Enter and Leave
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen flex flex-col justify-between bg-linear-to-b from-gray-100 via-green-100 to-green-700">

      {/* Content Wrapper */}
      <div className="w-full">

        {/* Header Section */}
        <header className="px-6 py-8 w-full">
          <h1 className="text-2xl font-bold text-black ">FINCA</h1>
        </header>

        <main className="flex flex-col items-center justify-center mt-10 px-6">

          {/* Error Icon  */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="relative h-25 w-25 bg-black rounded-full flex items-center justify-center mb-16 shadow-2xl">
              
            <span className="text-white text-6xl font-bold">!</span>
          </motion.div>

          {/* Error Text */}
          <div className="text-center space-y-4 mb-14">
            <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
              OOPS!
            </h1>
            <p className="text-xl font-medium text-gray-800 opacity-90 leading-relaxed">
              We’re sorry, there’s <br /> been an error
            </p>
          </div>

          {/* Back to Home Button with Hover Animation */}
          <Link to="/">
            <motion.button

              // Animation on Hover 
              whileHover={{ scale: 1.05, backgroundColor: "#194e20" }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white mt-8 px-8 py-4 rounded-full flex items-center gap-3 shadow-xl transition-colors duration-300"
            >
              <Home size={20} className="text-white" />
              <span className="font-bold text-lg">Back To Home</span>
            </motion.button>
          </Link>
        </main>
      </div>

      {/* Copyright Footer */}
      <footer className="px-6 py-8 text-center">
        <p className="text-white opacity-80 text-sm">
          Copyright © 2025 AADA. All rights reserved.
        </p>
      </footer>
    </motion.div>
  );
}