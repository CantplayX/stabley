"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Swap from "@/components/Swap";
import Buy from "@/components/Buy";
import Send from "@/components/Send";

export default function StableyApp() {
  const [activeTab, setActiveTab] = useState("swap");

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex justify-center pt-8">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <main>
        {activeTab === "swap" && <Swap />}
        {activeTab === "buy" && <Buy />}
        {activeTab === "send" && <Send />}
      </main>
    </div>
  );
}
