import React from "react";

function Footer() {
  return (
    <>
    <div className="grid grid-cols-[40%_60%]  mt-40 mb-2 mx-3 sm:mx-0  max-w-[1500px] justify-self-center  border-b-[1px] border-gray-500/20 pb-5">
      <div className="flex flex-col justify-start ">
        <h1 className="text-2xl font-semibold">FreshCart</h1>
        <p className="text-sm text-gray-500/60">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, hic.
        </p>
      </div>
      <div className="grid grid-cols-3 md:gap-40">
        <div className="flex flex-col ">
          <h1 className="text-md font-bold mb-3">Quick Links</h1>
          <ul className="text-gray-500/60 text-xs">
            <li>Home</li>
            <li>Best Sellers</li>
            <li>Offers & Deals</li>
            <li>Contact Us</li>
            <li>FAQs</li>
          </ul>
        </div>
        <div className="flex flex-col ">
          <h1 className="text-md font-bold mb-3">Need Help?</h1>
          <ul className="text-gray-500/60 text-sm">
            <li>Delivery Information</li>
            <li>Return & Regfused Policy</li>
            <li>Payment Methods</li>
            <li>Track your Order</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="flex flex-col">
          <h1 className="text-md font-bold mb-3">Follow Us</h1>
          <ul className="text-gray-500/60 text-sm">
            <li>Instagram</li>
            <li>Twitter</li>
            <li>Facebook</li>
            <li>YouTube</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="text-gray-500/60 text-sm justify-self-center mb-10">Copyright 2025 Lorem ipsum dolor sit.</div>
    </>
  );
}

export default Footer;
