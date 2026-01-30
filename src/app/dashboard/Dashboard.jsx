import { useState } from "react";
import React from "react";
import MessageCard from "../../components/dashboard comp/MessageCard";
import OrderCard from "../../components/dashboard comp/OrderCard";
import { Funnel, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("all");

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
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-green-100 to-green-700 flex flex-col  ">
      {/* Header */}
      <div className="mx-auto">
        <header className="px-6 py-8 ">
          <p className="text-2xl font-bold  text-black">FINCA</p>
        </header>

        <main className="mx-6">
          {/* Dashboard */}
          <div>
            <h2 className="font-bold text-4xl">Dashboard</h2>
          </div>
          {/* 
      Registration request */}
          <div className="">
            <p className="font-medium">Registration requests</p>

            <div className="bg-white max-w-md rounded-lg py-4 mt-4 mb-8">
              <p className="px-6 font-light">
                <span className="font-medium"> aada.technology@gmail.com</span>{" "}
                is requesting to register
                <span className="font-medium text-[#8A8A8A] text-sm justify-end flex mt-2">
                  10/12/2025
                </span>
              </p>
              <div className="flex gap-4 justify-end px-4 mt-2">
                <button className="bg-red-700 text-white px-3 rounded-lg">
                  Decline
                </button>
                <button className="bg-green-900 text-white px-3 rounded-lg ">
                  Accept
                </button>
              </div>
            </div>
          </div>

          {/* Main card */}
          <div className="flex justify-between  max-w-md ">
            <div className="flex">
              <button
                onClick={() => setActiveTab("all")}
                className={`font-bold px-8 py-2 rounded-xl ${
                  activeTab === "all" ? "bg-black text-white" : "bg-white"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`font-bold px-6 py-2 rounded-xl ${
                  activeTab === "orders" ? "bg-black text-white" : "bg-white"
                }`}
              >
                Order
              </button>
              <button
                onClick={() => setActiveTab("messages")}
                className={`font-bold px-4 py-2 rounded-xl ${
                  activeTab === "messages" ? "bg-black text-white" : "bg-white"
                }`}
              >
                Messages
              </button>
            </div>
            <div>
              <p className=" font-bold">
                {" "}
                <Funnel size={25} />
              </p>
            </div>
          </div>

          {/* Content Card */}
          <div className="bg-white -mt-2 max-w-md rounded-lg min-h-[400px] px-6 py-4 mb-8">
            {activeTab === "all" && (
              <MessageCard
                email="aada.technology@gmail.com"
                message="Hi, I would like find out what ..."
                date="06/12/2025"
              />
            )}

            {activeTab === "orders" && (
              <OrderCard
                orderId="#21FNDFLFE"
                items="2kg Avocado, ..."
                date="06/12/2025"
              />
            )}

            {activeTab === "messages" && (
              <MessageCard
                email="aada.technology@gmail.com"
                message="Hi, I would like find out what ..."
                date="06/12/2025"
              />
            )}
          </div>
        </main>
      </div>
      {/* Footer */}
      <footer className="text-center mt-auto pb-8 text-white text-sm">
        <p className="">Copyright © 2025 AADA. All rights reserved.</p>
      </footer>
    </div>
  );
}
