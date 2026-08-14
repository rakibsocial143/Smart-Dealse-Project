

import { FiSearch } from "react-icons/fi";
import { Link } from "react-router";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#FCE7F3] via-[#F8FAFC] to-[#E0F2FE]">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-[#14213D]">
          Deal Your{" "}
          <span className="bg-gradient-to-r from-[#6D28D9] to-[#A855F7] bg-clip-text text-transparent">
            Products
          </span>
          <br />
          In A{" "}
          <span className="bg-gradient-to-r from-[#6D28D9] to-[#A855F7] bg-clip-text text-transparent">
            Smart
          </span>{" "}
          Way !
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-2xl text-sm text-[#7C8597]">
          SmartDeals helps you sell, resell, and shop from trusted local
          sellers — all in one place!
        </p>

        {/* Search */}
        <div className="mt-8 flex items-center w-full max-w-lg bg-white rounded-full shadow-md overflow-hidden border border-gray-100">
          <input
            type="text"
            placeholder="What Are You Looking For Today?"
            className="flex-1 px-6 py-3 text-sm outline-none bg-transparent"
          />

          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-[#6D28D9] to-[#A855F7] text-white mr-1">
            <FiSearch size={20} />
          </button>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex items-center gap-4">
          <Link
            to="/products"
            className="px-6 py-2 rounded-md text-sm font-medium text-white bg-gradient-to-r from-[#6D28D9] to-[#A855F7]"
          >
            Watch All Products
          </Link>

          <Link
            to="/add-product"
            className="px-6 py-2 rounded-md text-sm font-medium border border-[#A855F7] text-[#6D28D9] bg-white"
          >
            Post a Product
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;