"use client";
import Image from "next/image";
import { useState } from "react";

export default function Buy() {
  const [selectedPayment, setSelectedPayment] = useState("debit");

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] py-8">
      <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-4">
        {/* Buy Badge */}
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
              <Image
                src="/card_colored.svg"
                alt="swap"
                width={12}
                height={12}
              />
              <span className="text-[12px] text-transparent bg-clip-text bg-gradient-to-r from-[#BB80FF] via-[#10D7FF] to-[#FFFFFF]">
                Buy
              </span>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-[48px] font-[500] text-[#CECECE] text-balance leading-tight">
            Start Buying your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BB80FF] via-[#10D7FF] to-[#FFFFFF]">
              Stablecoins.
            </span>
          </h1>
        </div>

        {/* Payment Method Card */}
        <div className="border border-[#CECECE1A] rounded-[32px] p-6 space-y-4 w-[604px] h-[503px] flex flex-col items-center justify-center">
          <div className="space-y-4 w-[572px] h-[391px]">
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
                  src="/card_colored.svg"
                  alt="swap"
                  width={32}
                  height={32}
                />
              </div>
              <span className="text-white text-[24px] font-medium">
                Buy with Debit Card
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
                Buy with PayPal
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
              <div className="h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center">
                <Image src="/binance.svg" alt="swap" width={32} height={32} />
              </div>
              <span className="text-white text-[24px] font-medium">
                Buy with Binance
              </span>
            </button>
          </div>

          {/* Buy Button */}
          <button className="w-full bg-[#CECECE0D] hover:bg-gradient-to-r hover:from-[#BB80FF] hover:via-[#10D7FF] hover:to-[#FFFFFF] hover:text-black text-white py-4 text-[18px] font-semibold rounded-[24px] flex items-center justify-center space-x-3 transition-all border border-[#CECECE1A]">
            <Image src="/card_dark.svg" alt="swap" width={32} height={32} />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
}
