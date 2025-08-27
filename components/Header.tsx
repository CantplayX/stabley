"use client";
import { useState } from "react";
import { Repeat, CreditCard, Send, Wallet } from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const gradientBorderStyle = {
    background: "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
    padding: "1px",
  };

  const gradientIconStyle = {
    background: "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
    padding: "1px",
  };

  return (
    <header className="border border-[#CECECE33] w-[1360px] h-[105px] rounded-[24px] flex items-center px-6">
      <div className="flex w-full items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Image width={37} height={24} alt="eicon" src="/stabley_icon.svg" />
          <span className="text-[30px] font-bold text-white">Stabley</span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center justify-center space-x-1 border border-[#CECECE33] w-[326px] h-[57px] py-[4px] px-[4px] rounded-full">
          <div className={activeTab === "swap" ? "rounded-full" : ""} style={activeTab === "swap" ? gradientBorderStyle : {}}>
            <button
              onClick={() => setActiveTab("swap")}
              className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                activeTab === "swap"
                  ? "text-white w-[125px] h-[47px] bg-black border-transparent"
                  : "border-[#CECECE33] border-[0.5px] text-[#CECECE33] font-bold hover:text-white hover:border-gray-600 w-[86px] h-[49px]"
              }`}
            >
              {activeTab === "swap" && (
                <div
                  className="h-4 w-4 rounded-full flex items-center justify-center"
                  style={gradientIconStyle}
                >
                  <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
                    <Repeat className="h-3 w-3" />
                  </div>
                </div>
              )}
              <span className="text-[20px] font-medium">Swap</span>
            </button>
          </div>
          <div className={activeTab === "buy" ? "rounded-full" : ""} style={activeTab === "buy" ? gradientBorderStyle : {}}>
            <button
              onClick={() => setActiveTab("buy")}
              className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                activeTab === "buy"
                  ? "text-white w-[125px] h-[47px] bg-black border-transparent"
                  : "border-[#CECECE33] border-[0.5px] text-[#CECECE33] font-bold hover:text-white hover:border-gray-600 w-[86px] h-[49px]"
              }`}
            >
              {activeTab === "buy" && (
                <div
                  className="h-4 w-4 rounded-full flex items-center justify-center"
                  style={gradientIconStyle}
                >
                  <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
                    <CreditCard className="h-3 w-3" />
                  </div>
                </div>
              )}
              <span className="text-[20px] font-medium">Buy</span>
            </button>
          </div>
          <div className={activeTab === "send" ? "rounded-full" : ""} style={activeTab === "send" ? gradientBorderStyle : {}}>
            <button
              onClick={() => setActiveTab("send")}
              className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-full border transition-all ${
                activeTab === "send"
                  ? "text-white w-[125px] h-[47px] bg-black border-transparent"
                  : "border-[#CECECE33] border-[0.5px] text-[#CECECE33] font-bold hover:text-white hover:border-gray-600 w-[86px] h-[49px]"
              }`}
            >
              {activeTab === "send" && (
                <div
                  className="h-4 w-4 rounded-full flex items-center justify-center"
                  style={gradientIconStyle}
                >
                  <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
                    <Send className="h-3 w-3" />
                  </div>
                </div>
              )}
              <span className="text-[20px] font-medium">Send</span>
            </button>
          </div>
        </nav>

        {/* Connect Wallet Button */}
        {!isWalletConnected ? (
          <button
            onClick={() => setIsWalletConnected(true)}
            className="text-black border-0 px-6 py-2 flex items-center justify-center transition-all w-[198px] h-[48px] rounded-[24px]"
            style={{
              background: "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
            }}
          >
            <Wallet className="h-4 w-4 mr-2" />
            <span className="font-semibold text-[16px]">Connect Wallet</span>
          </button>
        ) : (
          <div className="rounded-[24px]" style={gradientBorderStyle}>
            <button className="bg-gray-900 text-white w-[176px] h-[46px] rounded-[24px] px-4 py-2 flex items-center justify-center space-x-2">
              <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">T</span>
              </div>
              <span>2HT48...J78t</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
