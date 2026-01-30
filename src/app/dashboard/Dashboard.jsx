import { useState } from "react";
import React from "react";
import MessageCard from "../../components/dashboard comp/MessageCard";
import OrderCard from "../../components/dashboard comp/OrderCard";
import FilterModal from "../../components/dashboard comp/FilterModal";
import { Funnel, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    sortBy: "New",
    order: "Ascending",
    date: "",
    status: "All Status",
  });

  const messages = [
    {
      email: "aada.technology@gmail.com",
      message: "Hi, I would like find out what ...",
      date: "06/12/2025",
    },
  ];

  const orders = [
    {
      orderId: "#21FNDFLFE",
      items: "2kg Avocado, ...",
      date: "06/12/2025",
    },
  ];

  return (
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 4cf537c ( added animation to my pages)
    <motion.div
      className="min-h-screen bg-gradient-to-b from-gray-100 via-green-100 to-green-700 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
<<<<<<< HEAD
      {/* Header */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header
          className="py-6 sm:py-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p className="text-xl sm:text-2xl font-bold text-black">FINCA</p>
        </motion.header>

        <main className="pb-8">
          {/* Dashboard Title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl">Dashboard</h2>
          </motion.div>

          {/* Registration request */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <p className="font-medium mb-3 text-sm sm:text-base">Registration requests</p>

            <motion.div
              className="bg-white w-full rounded-lg py-4 px-4 sm:px-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="space-y-3">
                <p className="font-light text-sm sm:text-base break-words">
                  <span className="font-medium">aada.technology@gmail.com</span>{" "}
                  is requesting to register
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-[#8A8A8A] text-xs sm:text-sm">
                    10/12/2025
                  </span>
                  <motion.div
                    className="flex gap-2 sm:gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                  >
                    <motion.button
                      className="bg-red-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Decline
                    </motion.button>
                    <motion.button
                      className="bg-green-900 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Accept
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Tab buttons with Filter Icon */}
          <motion.div
            className="flex justify-between items-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="flex gap-1 sm:gap-2">
              <motion.button
                onClick={() => setActiveTab("all")}
                className={`font-bold px-4 sm:px-8 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "all" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("orders")}
                className={`font-bold px-3 sm:px-6 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "orders" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Orders
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("messages")}
                className={`font-bold px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "messages" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Messages
              </motion.button>
            </div>

            {/* Filter Icon Button */}
            <motion.button
              onClick={() => setIsFilterOpen(true)}
              className="p-2 hover:scale-110 transition-transform flex-shrink-0"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Funnel size={24} className="sm:w-7 sm:h-7" />
            </motion.button>
          </motion.div>

          {/* Content Card with tab switching animation */}
          <motion.div
            className="bg-white -mt-2 w-full rounded-lg min-h-[350px] sm:min-h-[400px] px-4 sm:px-6 py-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {activeTab === "all" && (
                <motion.div
                  key="all"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessageCard
                    email="aada.technology@gmail.com"
                    message="Hi, I would like find out what ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <OrderCard
                    orderId="#21FNDFLFE"
                    items="2kg Avocado, ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}

              {activeTab === "messages" && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessageCard
                    email="aada.technology@gmail.com"
                    message="Hi, I would like find out what ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>

      {/* Footer */}
      <motion.footer
        className="text-center mt-auto pb-6 sm:pb-8 text-white text-xs sm:text-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p>Copyright © 2025 AADA. All rights reserved.</p>
      </motion.footer>

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
      />
    </motion.div>
=======
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-green-100 to-green-700 flex flex-col  ">
=======
>>>>>>> 4cf537c ( added animation to my pages)
      {/* Header */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header
          className="py-6 sm:py-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p className="text-xl sm:text-2xl font-bold text-black">FINCA</p>
        </motion.header>

        <main className="pb-8">
          {/* Dashboard Title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl">Dashboard</h2>
          </motion.div>

          {/* Registration request */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <p className="font-medium mb-3 text-sm sm:text-base">Registration requests</p>

            <motion.div
              className="bg-white w-full rounded-lg py-4 px-4 sm:px-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="space-y-3">
                <p className="font-light text-sm sm:text-base break-words">
                  <span className="font-medium">aada.technology@gmail.com</span>{" "}
                  is requesting to register
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-[#8A8A8A] text-xs sm:text-sm">
                    10/12/2025
                  </span>
                  <motion.div
                    className="flex gap-2 sm:gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                  >
                    <motion.button
                      className="bg-red-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Decline
                    </motion.button>
                    <motion.button
                      className="bg-green-900 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Accept
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Tab buttons with Filter Icon */}
          <motion.div
            className="flex justify-between items-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="flex gap-1 sm:gap-2">
              <motion.button
                onClick={() => setActiveTab("all")}
                className={`font-bold px-4 sm:px-8 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "all" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("orders")}
                className={`font-bold px-3 sm:px-6 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "orders" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Orders
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("messages")}
                className={`font-bold px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm ${
                  activeTab === "messages" ? "bg-black text-white" : "bg-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Messages
              </motion.button>
            </div>

            {/* Filter Icon Button */}
            <motion.button
              onClick={() => setIsFilterOpen(true)}
              className="p-2 hover:scale-110 transition-transform flex-shrink-0"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Funnel size={24} className="sm:w-7 sm:h-7" />
            </motion.button>
          </motion.div>

          {/* Content Card with tab switching animation */}
          <motion.div
            className="bg-white -mt-2 w-full rounded-lg min-h-[350px] sm:min-h-[400px] px-4 sm:px-6 py-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {activeTab === "all" && (
                <motion.div
                  key="all"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessageCard
                    email="aada.technology@gmail.com"
                    message="Hi, I would like find out what ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <OrderCard
                    orderId="#21FNDFLFE"
                    items="2kg Avocado, ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}

              {activeTab === "messages" && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessageCard
                    email="aada.technology@gmail.com"
                    message="Hi, I would like find out what ..."
                    date="06/12/2025"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>

      {/* Footer */}
<<<<<<< HEAD
      <footer className="text-center mt-auto pb-8 text-white text-sm">
        <p className="">Copyright © 2025 AADA. All rights reserved.</p>
      </footer>
    </div>
>>>>>>> 4028396 (created order details page)
=======
      <motion.footer
        className="text-center mt-auto pb-6 sm:pb-8 text-white text-xs sm:text-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p>Copyright © 2025 AADA. All rights reserved.</p>
      </motion.footer>

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
      />
    </motion.div>
>>>>>>> 4cf537c ( added animation to my pages)
  );
}