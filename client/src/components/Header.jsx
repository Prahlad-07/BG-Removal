import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="w-full px-6 lg:px-28 mt-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
      
      {/* ---------- Left Side ---------- */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:w-1/2 space-y-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 leading-tight">
          Remove the <br />
          Backgroud
          from <br />
          your images for free.
        </h1>

        <p className="text-zinc-600 text-base leading-relaxed max-w-md">
          Upload your image and let our AI automatically remove the background
          in seconds — 100% free and instant.
        </p>

        {/* ✅ Upload Section */}
        <div className="mt-6 flex justify-center lg:justify-start">
          <label
            htmlFor="file-upload"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full 
                       bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                       text-white font-medium cursor-pointer shadow-lg
                       hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            <img
              src={assets.upload_btn_icon}
              alt="Upload Icon"
              className="w-5 h-5 invert"
            />
            <span>Upload your image</span>
          </label>
          <input id="file-upload" type="file" className="hidden" />
        </div>
      </div>

      {/* ---------- Right Side ---------- */}
      <div className="lg:w-1/2 flex justify-center">
        <img
          src={assets.header_img}
          alt="Header Preview"
          className="w-full max-w-md rounded-2xl shadow-2xl"
        />
      </div>
    </div>
  );
};

export default Header;
