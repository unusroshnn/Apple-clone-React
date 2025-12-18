import React from "react";
import { FaAngleDown } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-6">
     
      <div className="text-gray-500 text-xs space-y-3 items-center py-5 grid px-4 md:px-64">
        <p>
          ◊Instant cashback is available with the purchase of an{" "}
          <a href="#" className="underline font-semibold">
            eligible product
          </a>{" "}
          with qualifying American Express, Axis Bank and ICICI Bank cards only.
          Minimum transaction value of ₹10001 applies.{" "}
          <a href="#" className="underline font-semibold">
            Click here
          </a>{" "}
          to see instant cashback amounts and eligible devices.
        </p>

        <p>
          ‡No Cost EMI is available with the purchase of an{" "}
          <a href="#" className="underline font-semibold">
            eligible product
          </a>{" "}
          made using qualifying cards on 3- or 6-month tenures from most leading
          card issuers. Terms apply.
        </p>

        <p>
          1. Testing conducted by Apple in July 2025 using AirPods Pro 3 paired
          with iPhone 16.
        </p>

        <p>A subscription is required for Apple TV+.</p>

        <p>
          Features are subject to change. Some features may not be available in
          all regions.
        </p>
      </div>

      <hr className="w-11/12 md:w-4/6 mx-auto border-gray-300 my-4" />

      <div className="hidden md:flex justify-center px-16 text-gray-700 text-xs max-w-6xl mx-auto">
        <div className="w-1/6 px-4">
          <p className="font-semibold mb-2">Shop and Learn</p>
          <div className="flex flex-col space-y-2">
            <a href="#">Store</a>
            <a href="#">Mac</a>
            <a href="#">iPad</a>
            <a href="#">iPhone</a>
            <a href="#">Watch</a>
            <a href="#">AirPods</a>
            <a href="#">TV & Home</a>
            <a href="#">Accessories</a>
          </div>
        </div>

        <div className="w-1/6 px-4">
          <p className="font-semibold mb-2">Account</p>
          <div className="flex flex-col space-y-2">
            <a href="#">Manage Your Apple Account</a>
            <a href="#">Apple Store Account</a>
            <a href="#">iCloud.com</a>
          </div>
        </div>

        <div className="w-1/6 px-4">
          <p className="font-semibold mb-2">Apple Store</p>
          <div className="flex flex-col space-y-2">
            <a href="#">Find a Store</a>
            <a href="#">Genius Bar</a>
            <a href="#">Order Status</a>
            <a href="#">Shopping Help</a>
          </div>
        </div>

        <div className="w-1/6 px-4">
          <p className="font-semibold mb-2">Apple Values</p>
          <div className="flex flex-col space-y-2">
            <a href="#">Accessibility</a>
            <a href="#">Environment</a>
            <a href="#">Privacy</a>
          </div>
        </div>

        <div className="w-1/6 px-4">
          <p className="font-semibold mb-2">About Apple</p>
          <div className="flex flex-col space-y-2">
            <a href="#">Newsroom</a>
            <a href="#">Careers</a>
            <a href="#">Investors</a>
          </div>
        </div>
      </div>
      <div className="md:hidden space-y-2 mt-4">
        {[
          "Shop and Learn",
          "Apple Wallet",
          "Account",
          "Entertainment",
          "Apple Store",
          "For Business",
          "For Education",
          "For Healthcare",
          "Apple Values",
          "About Apple",
        ].map((item) => (
          <div key={item}>
            <div className="flex justify-between items-center px-5 text-sm">
              <p>{item}</p>
              <FaAngleDown />
            </div>
            <hr className="mx-5 border-gray-300" />
          </div>
        ))}
      </div>

      <div className="text-gray-500 px-4 text-xs mt-8 md:px-64">
        <p>
          More ways to shop:{" "}
          <a href="#" className="text-blue-500 underline">
            Find an Apple Store
          </a>{" "}
          or call{" "}
          <a href="#" className="text-blue-500 underline">
            000800 040 1966
          </a>
          .
        </p>
      </div>

      <hr className="hidden md:block md:w-4/6 mx-auto border-gray-300 my-4" />

      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-64 text-gray-500 text-xs py-4 space-y-2">
        <p>Copyright © 2025 Apple Inc. All rights reserved.</p>

        <ul className="flex gap-2 font-semibold">
          <li><a href="#" className="hover:underline">Privacy Policy</a></li>
          <li>|</li>
          <li><a href="#" className="hover:underline">Terms of Use</a></li>
          <li>|</li>
          <li><a href="#" className="hover:underline">Site Map</a></li>
        </ul>

        <p>India</p>
      </div>

      <div className="text-center text-[11px] text-gray-500 pb-6">
        Made by{" "}
        <span className="font-medium text-gray-600 hover:text-black transition">
          Unus Chinnappan
        </span>
      </div>
    </footer>
  );
};

export default Footer;
