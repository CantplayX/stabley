"use client";
import Image from "next/image";
import { useState } from "react";

export default function Send() {
  const [selectedPayment, setSelectedPayment] = useState("paypal");
  const [sendCurrency, setSendCurrency] = useState("USDT");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currencies = ["USDT", "USDC", "USD"];

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] py-8">
      <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-4">
        {/* Send Badge */}
        <div className="flex justify-center mb-8">
          <div
            className="bg-gray-900 rounded-full px-3 py-1 flex items-center space-x-2 relative"
            style={{
              background:
                "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF)",
              padding: "1px",
            }}
          >
            <div className="bg-gray-900 rounded-full px-3 py-1 flex items-center space-x-2">
              <Image src="/send_1.svg" alt="send" width={12} height={12} />
              <span className="text-[12px] text-transparent bg-clip-text bg-gradient-to-r from-[#BB80FF] via-[#10D7FF] to-[#FFFFFF]">
                Send
              </span>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-12 w-[700px] h-[112px]">
          <h1 className="text-[48px] font-[500] text-[#CECECE] text-balance leading-tight">
            Send your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BB80FF] via-[#10D7FF] to-[#FFFFFF]">
              {"\n"} Stablecoins
            </span>{" "}
            anywhere.
          </h1>
        </div>

        {/* Send Interface Card */}
        <div className="border border-[#CECECE1A] rounded-[32px] p-6 space-y-4 w-[604px] h-[947px] flex flex-col items-center justify-center ">
          {/* You Send Section */}
          <div className="border border-[#CECECE1A] rounded-[24px] p-6 space-y-4 w-[572px] h-[159px] bg-[#CECECE0D] mt-4">
            <label className="text-[20px] text-[#696969]">You Send</label>
            <div className="">
              <div className="flex items-center justify-between mb-2">
                <div className="relative">
                  <div
                    className="flex items-center gap-4 w-[131px] h-[48px] rounded-full border border-[#CECECE1A] cursor-pointer"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">T</span>
                    </div>
                    <span className="text-white font-[23px]">
                      {sendCurrency}
                    </span>
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-[131px] bg-gray-800 border border-[#CECECE1A] rounded-lg z-10">
                      {currencies.map((currency) => (
                        <div
                          key={currency}
                          className="px-3 py-2 text-white hover:bg-gray-700 cursor-pointer"
                          onClick={() => {
                            setSendCurrency(currency);
                            setIsDropdownOpen(false);
                          }}
                        >
                          {currency}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-white text-2xl font-bold">00.00</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white text-sm">Bal: $123,465.00</span>
                <button className="text-center gap-4 w-[57px] h-[24px] text-[14px] rounded-full border border-[#CECECE1A]">
                  MAX
                </button>
              </div>
            </div>
          </div>

          {/* Send Arrow */}
          <div className="flex justify-center py-2">
            <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center mt-[-36px]">
              <Image src="/send_2.svg" alt="send" width={40} height={40} />
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="border border-[#CECECE1A] rounded-[24px] p-6 space-y-4 w-[572px] h-[391px] ">
            <div className="space-y-4 ">
              <h2 className="text-[20px] font-[500] text-[#696969] mb-8">
                Select Payment Method
              </h2>
              <button
                onClick={() => setSelectedPayment("debit")}
                className={`w-full bg-[#CECECE0D] hover:bg-[#CECECE1A] border rounded-[24px] p-6 flex items-center space-x-4 transition-all ${
                  selectedPayment === "debit"
                    ? "border-gradient-button"
                    : "border-[#CECECE1A]"
                }`}
                style={
                  selectedPayment === "debit"
                    ? {
                        border: "1px solid",
                        borderImage:
                          "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF) 1 ",
                      }
                    : {}
                }
              >
                <div className="h-8 w-8 flex items-center justify-center">
                  <Image
                    src="/bank_house.svg"
                    alt="swap"
                    width={32}
                    height={32}
                  />
                </div>
                <span className="text-white text-[24px] font-medium">
                  Send to Bank
                </span>
              </button>

              <button
                onClick={() => setSelectedPayment("paypal")}
                className={`w-full bg-[#CECECE0D] hover:bg-[#CECECE1A] border rounded-[24px] p-6 flex items-center space-x-4 transition-all ${
                  selectedPayment === "paypal"
                    ? "border-gradient-button"
                    : "border-[#CECECE1A]"
                }`}
                style={
                  selectedPayment === "paypal"
                    ? {
                        border: "1px solid",
                        borderImage:
                          "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF) 1",
                      }
                    : {}
                }
              >
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <Image src="/paypal.svg" alt="swap" width={32} height={32} />
                </div>
                <span className="text-white text-[24px] font-medium">
                  Send to PayPal
                </span>
              </button>

              <button
                onClick={() => setSelectedPayment("binance")}
                className={`w-full bg-[#CECECE0D] hover:bg-[#CECECE1A] border rounded-[24px] p-6 flex items-center space-x-4 transition-all ${
                  selectedPayment === "binance"
                    ? "border-gradient-button"
                    : "border-[#CECECE1A]"
                }`}
                style={
                  selectedPayment === "binance"
                    ? {
                        border: "1px solid",
                        borderImage:
                          "linear-gradient(to right, #BB80FF, #10D7FF, #FFFFFF) 1",
                      }
                    : {}
                }
              >
                <div className="h-8 w-8 rounded-full  flex items-center justify-center">
                  <Image
                    src="/card_colored.svg"
                    alt="swap"
                    width={32}
                    height={32}
                  />
                </div>
                <span className="text-white text-[24px] font-medium">
                  Send to Wallet
                </span>
              </button>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="space-y-3 pt-4 bg-[#CECECE0D] border border-[#CECECE1A] rounded-[24px] p-6 w-[572px] h-[133px]">
            <div className="flex justify-between text-sm">
              <span className="text-[#696969] text-[20px]">Slippage</span>
              <span className="text-white text-[16px]">0.5%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#696969] text-[20px]">Fee</span>
              <span className="text-white text-[16px]">$0.5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#696969] text-[20px]">Tx ID</span>
              <span className="text-white text-[16px]">25Grt...6gf</span>
            </div>
          </div>

          {/* Send Button */}
          <button className=" bg-[#CECECE0D] border border-[#CECECE1A] rounded-[24px] w-full h-[64px] hover:bg-gradient-to-r hover:from-[#BB80FF] hover:via-[#10D7FF] hover:to-[#FFFFFF] hover:text-black text-[#FFFFFF80]  text-[16px] font-semibold  flex items-center justify-center gap-2 mb-2 ">
            <Image src="/send_3.svg" alt="swap" width={32} height={32} />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
