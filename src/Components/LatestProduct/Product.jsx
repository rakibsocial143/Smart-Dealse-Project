import { Link } from "react-router";

const ProductCard = ({ products }) => {
  const {
    _id,
    title,
    image,
    price_min,
    price_max,
    created_at,
  } = products;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md duration-300">
      <div className="h-52 overflow-hidden rounded-md bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="pt-4 space-y-2">
        <h2 className="text-[22px] font-semibold text-[#1F2937] leading-snug">
          {title} - [ {created_at} ]
        </h2>

        <p className="text-[20px] font-bold bg-gradient-to-r from-[#6B35E8] to-[#A15CF8] bg-clip-text text-transparent">
          ${price_min} - ${price_max}
        </p>

        <Link
          to={`/product-details/${_id}`}
          className="btn w-full mt-3 h-11 bg-white border border-[#A15CF8] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white rounded-md font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;