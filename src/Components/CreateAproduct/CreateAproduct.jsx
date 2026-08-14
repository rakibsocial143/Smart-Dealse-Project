// import { useState } from "react";
import { Link } from 'react-router';
import { FiArrowLeft, FiChevronDown, FiImage } from "react-icons/fi";
// import axios from 'axios'
import useAuth from '../../Hooks/useAuth'
// import useAxios from '../../Hooks/useAxios'
import useAxiosSecure from '../../Hooks/useAxiosSecure'

const CreateProduct = () => {
    

    const { user } = useAuth();
    // const axiosInstance = useAxios();
    const axiosSecure = useAxiosSecure();


  const handleChange = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const minPrice = e.target.minPrice.value;
    const maxPrice = e.target.maxPrice.value;
    const image = e.target.imageUrl.value;
    const useTime = e.target.usageTime.value;

    const newProduct = {title:name, price_min:minPrice, price_max:maxPrice, image,created_at: useTime, email: user.email, seller_name: user.displayName };

    // axios.post('http://localhost:3000/products', newProduct)
    // .then(res => {
    //     console.log('after axios post: ',res.data)
    // })

//     axiosInstance.post('/products', newProduct)
//     .then(res => {
//         console.log(res.data)
//     })


//   };

    axiosSecure.post('/products', newProduct)
    .then(res => {
        console.log(res.data)
        if (res.data.acknowledged) {
          alert("this data added successfull");
          // const remainingBids = bids.filter((bid) => bid._id !== _id);
          // setBids(remainingBids);
        }
    })
};

  return (
    <div className="min-h-screen bg-base-200 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-base-content/70 hover:text-primary transition-colors mb-6"
        >
          <FiArrowLeft />
          Back To Products
        </Link>

        {/* Heading */}
        <h1 className="text-center text-3xl md:text-4xl font-extrabold mb-8">
          Create <span className="text-primary">A Product</span>
        </h1>

        {/* Form Card */}
        <form
          onSubmit={handleChange}
          className="bg-base-100 rounded-2xl shadow-sm border border-base-300 p-6 md:p-8 space-y-6"
        >
          {/* Title & Category */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Name:</span>
              </label>
              <input
                type="text"
                name="name"
                // onChange={handleChange}
                placeholder="Your Pro Name:"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Category</span>
              </label>
              <div className="relative">
                <select
                  name="category"
                  onChange={handleChange}
                  className="select select-bordered w-full appearance-none pr-9 focus:select-primary"
                >
                  <option value="" disabled>
                    Select a Category
                  </option>
                  {/* {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))} */}
                </select>
                <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50" />
              </div>
            </div>
          </div>

          {/* Min / Max Price */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Min Price You want to Sale ($)</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                name="minPrice"
                // value={form.minPrice}
                // onChange={handleChange}
                placeholder="Min Price"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Max Price You want to Sale ($)</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                name="maxPrice"
                // value={form.maxPrice}
                // onChange={handleChange}
                placeholder="Max Price"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>
          </div>

          {/* Condition & Usage time */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Product Condition</span>
              </label>
              <div className="flex items-center gap-6 h-12">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="condition"
                    value="Brand New"
                    // checked={form.condition === "Brand New"}
                    onChange={handleChange}
                    className="radio radio-primary radio-sm"
                  />
                  <span className="text-sm">Brand New</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="condition"
                    value="Used"
                    // checked={form.condition === "Used"}
                    // onChange={handleChange}
                    className="radio radio-primary radio-sm"
                  />
                  <span className="text-sm">Used</span>
                </label>
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Product Usage time</span>
              </label>
              <input
                type="text"
                name="usageTime"
                // value={form.usageTime}
                // onChange={handleChange}
                placeholder="Using year or month ? "
                className="input input-bordered w-full focus:input-primary"
                // disabled={form.condition === "Brand New"}
              />
            </div>
          </div>

          {/* Product Image URL */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Your Product Image URL</span>
            </label>
            <div className="relative">
              <FiImage className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
              <input
                type="url"
                name="imageUrl"
                // value={form.imageUrl}
                // onChange={handleChange}
                placeholder="https://..."
                className="input input-bordered w-full pl-9 focus:input-primary"
              />
            </div>
          </div>

          {/* Seller Name & Email */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Seller Name</span>
              </label>
              <input
                type="text"
                name="sellerName"
                // value={form.sellerName}
                // onChange={handleChange}
                placeholder="e.g. Artisan Roasters"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Seller Email</span>
              </label>
              <input
                type="email"
                name="sellerEmail"
                // value={form.sellerEmail}
                // onChange={handleChange}
                placeholder="leli31955@nrlord.com"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>
          </div>

          {/* Seller Contact & Image */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Seller Contact</span>
              </label>
              <input
                type="text"
                name="sellerContact"
                // value={form.sellerContact}
                // onChange={handleChange}
                placeholder="e.g. +1-555-1234"
                className="input input-bordered w-full focus:input-primary"
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Seller Image URL</span>
              </label>
              <input
                type="url"
                name="sellerImageUrl"
                // value={form.sellerImageUrl}
                // onChange={handleChange}
                placeholder="https://..."
                className="input input-bordered w-full focus:input-primary"
              />
            </div>
          </div>

          {/* Location */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Location</span>
            </label>
            <input
              type="text"
              name="location"
            //   value={form.location}
            //   onChange={handleChange}
              placeholder="City, Country"
              className="input input-bordered w-full focus:input-primary"
            />
          </div>

          {/* Description */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium">Simple Description about your Product</span>
            </label>
            <textarea
              name="description"
            //   value={form.description}
            //   onChange={handleChange}
              rows={4}
              placeholder="e.g. I bought this product 3 month ago. did not used more than 1/2 time. actually learning guitar is so tough...."
              className="textarea textarea-bordered w-full focus:textarea-primary resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            // disabled={submitting}
            className="btn w-full border-none text-white my-bg text-sm font-medium"
          >
            Create A Product
            {/* {submitting ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              "Create A Product"
            )} */}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;