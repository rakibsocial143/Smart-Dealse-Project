import { useEffect, use, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import useAxiosSecure from '../../Hooks/useAxiosSecure'

const MyBids = () => {
  const { user,loading } = use(AuthContext);
  const [bids, setBids] = useState([]);
  const axiosSecure = useAxiosSecure();

  useEffect(()=> {
    if (loading) return ;

    axiosSecure.get(`/bids?email=${user.email}`)
    .then(res => {
      setBids(res.data)
    })
  },[user, axiosSecure, loading])

  // useEffect(() => {
  //   if (user?.email) {
  //     axiosSecure.get(`/bids?email=${user.email}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         if (Array.isArray(data)) {
  //           setBids(data);
  //         } else {
  //           console.error("Unexpected response:", data);
  //           setBids([]);
  //         }
  //       });
  //   }
  // }, [user,axiosSecure]);

  //   useEffect(() => {
  //   if (user?.email) {
  //     user.getIdToken().then(token => {
  //       fetch(`http://localhost:3000/bids?email=${user.email}`, {
  //         headers: {
  //           authorization: `Bearer ${token}`
  //         }
  //       })
  //         .then((res) => res.json())
  //         .then((data) => {
  //           if (Array.isArray(data)) {
  //             setBids(data);
  //           } else {
  //             console.error('Unexpected response:', data);
  //             setBids([]);
  //           }
  //         });
  //     });
  //   }
  // }, [user]);
 

  const hendleRemoveBid = (_id) => {
    console.log("remove this success full", _id);

    axiosSecure.delete(`bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("after delete bids:", data);
        if (data.deletedCount) {
          alert("this data deleted successfull");
          const remainingBids = bids.filter((bid) => bid._id !== _id);
          setBids(remainingBids);
        }
      });
  };

  return (
    <div className="border max-w-7xl mx-auto">
      <h2 className="my-text font-semibold my-10 text-center text-xl">
        My bids {bids.length}
      </h2>

      <div className="">
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL NO.</th>
                <th>Buyer Name</th>
                <th>Buter Email</th>
                <th>Bid Price</th>
                <th>Status</th>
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
                    <button className="badge badge-warning text-secondary">
                      {bid?.status || "Pending"}
                    </button>
                  </th>
                  <th>
                    <button
                      onClick={() => hendleRemoveBid(bid._id)}
                      className="btn btn-ghost btn-xs border-[#FF3D00] text-[#FF3D00]"
                    >
                      Remove Bid
                    </button>
                  </th>
                </tr>
              ))}
              {/* row 2 */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyBids;
