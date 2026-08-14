import { Link } from "react-router";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { useLoaderData } from "react-router";
import { useRef, use, useEffect, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import axios from "axios";

const ProductDetails = () => {
  const data = useLoaderData();
  const [bids, setBids] = useState([]);
  const { user } = use(AuthContext);
  const modalRef = useRef();

  const newbid = bids.map((bid) => console.log(bid._id));
  console.log(newbid);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/bids/${data._id}`, {
        headers: {
          Authorization: `Bearer ${user.accessToken}`,
        },
      })
      .then((res) => {
        console.log("bids for this product:", res.data);
        setBids(res.data);
      })
      .catch((error) => {
        console.error("Error fetching bids:", error);
      });
  }, [data, user]);
  // useEffect(() => {
  //     fetch(`http://localhost:3000/products/bids/${data._id}` ,{
  //       headers: {
  //         authorization: `Bearer ${user.accessToken}`
  //       }
  //     })
  //     .then(res => res.json())
  //     .then(data => {
  //       console.log('bids for this product:',data);
  //       setBids(data)
  //     })
  // },[data ,user])

  const handleModalOpen = () => {
    modalRef.current.showModal();
  };

  const handleSubmitBid = (e) => {
    e.preventDefault();

    const name = e.target.buyer_name.value;
    const email = e.target.buyer_email.value;
    const image = e.target.buyer_image.value;
    const price = e.target.bid_price.value;
    const contact = e.target.buyer_contact.value;

    const newBid = {
      productId: data._id,
      buyer_name: name,
      buyer_email: email,
      buyer_image: image,
      buyer_contact: contact,
      bid_price: price,
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after placing bid: ", data);
        if (data.insertedId) {
          alert("SuccessFull Placing Bid");
          modalRef.current.close();
        }
        newBid._id = data.insertedId;
        const newBids = [...bids, newBid];
        newBids.sort((a, b) => b.bid_price - a.bid_price);
        setBids(newBids);
      });
  };

  const {
    title,
    image,
    price_min,
    price_max,
    category,
    condition,
    usage,
    description,
    seller_image,
    seller_name,
    seller_contact,
    location,
  } = data;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="text-lg font-bold text-[#1F2937] mb-4">
              Product Description
            </h3>

            <div className="flex gap-8 text-sm mb-4">
              <p>
                <span className="font-semibold">Condition:</span> {condition}
              </p>

              <p>
                <span className="font-semibold">Usage:</span> {usage}
              </p>
            </div>

            <p className="text-gray-600 leading-7">{description}</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <Link
              to="/products"
              className="text-sm text-gray-500 hover:text-[#7C3AED]"
            >
              ← Back To Products
            </Link>

            <h1 className="text-4xl font-bold text-[#13294B] mt-2">{title}</h1>

            <p className="mt-2 text-sm text-[#7C3AED] font-medium">
              {category}
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-[#6B35E8] to-[#A15CF8] bg-clip-text text-transparent">
              ${price_min} - ${price_max}
            </h2>

            <p className="text-sm text-gray-500 mt-1">Price Negotiable</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-lg mb-4">Product Details</h3>

            <div className="space-y-2 text-gray-600">
              <p>
                <span className="font-medium text-gray-900">Category:</span>{" "}
                {category}
              </p>

              <p>
                <span className="font-medium text-gray-900">Condition:</span>{" "}
                {condition}
              </p>

              <p>
                <span className="font-medium text-gray-900">Usage:</span>{" "}
                {usage}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-lg mb-4">Seller Information</h3>

            <div className="flex items-center gap-4">
              <img
                src={seller_image}
                alt={seller_name}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-[#13294B]">{seller_name}</h4>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <FaMapMarkerAlt className="text-[#7C3AED]" />
                  {location}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <FaPhoneAlt className="text-[#7C3AED]" />
                  {seller_contact}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleModalOpen}
            className="btn w-full h-12 border-0 text-white font-semibold bg-gradient-to-r from-[#6B35E8] to-[#A15CF8]"
          >
            I Want Buy This Product
          </button>

          <div className="">
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            {/* <button className="btn" onClick={()=>document.getElementById('my_modal_5').showModal()}>open modal</button> */}

            <dialog
              ref={modalRef}
              className="modal modal-bottom sm:modal-middle"
            >
              <div className="modal-box">
                <div className="w-full max-w-xl bg-white rounded-lg p-8 shadow-md">
                  <h2 className="text-2xl font-bold text-center text-[#13294B] mb-8">
                    Give Seller Your Offered Price
                  </h2>

                  <form onSubmit={handleSubmitBid} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Buyer Name
                        </label>
                        <input
                          type="text"
                          defaultValue={user?.displayName}
                          readOnly
                          name="buyer_name"
                          placeholder="Your name"
                          className="input input-bordered w-full"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Buyer Email
                        </label>
                        <input
                          defaultValue={user?.email}
                          readOnly
                          type="email"
                          name="buyer_email"
                          placeholder="Your Email"
                          className="input input-bordered w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Buyer Image URL
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.photoURL}
                        readOnly
                        name="buyer_image"
                        placeholder="https://...your_img_url"
                        className="input input-bordered w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Place your Price
                      </label>
                      <input
                        type="number"
                        name="bid_price"
                        placeholder="Place Your Bid"
                        className="input input-bordered w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Info
                      </label>
                      <input
                        type="text"
                        name="buyer_contact"
                        placeholder="Add Contact +1-555-1234"
                        className="input input-bordered w-full"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-6">
                      <button
                        onClick={() => modalRef.current.close()}
                        type="button"
                        className="btn bg-white border border-[#A15CF8] text-[#7C3AED] hover:bg-[#F5F3FF]"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="btn border-0 bg-gradient-to-r from-[#6B35E8] to-[#A15CF8] text-white"
                      >
                        Submit Bid
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
      <div className="border my-10">
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO.</th>
                <th>Buyer Name</th>
                <th>Buter Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
              {/* row 2 */}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
