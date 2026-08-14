import { useEffect,useState } from 'react'
import { Link } from 'react-router'
import useAxiosSecure from '../../Hooks/useAxiosSecure'
import useAuth from '../../Hooks/useAuth'


const MyProduct = () => {
    const { user,loading } = useAuth();
    const axiosSecure = useAxiosSecure();
    const [ mypro, setMyPro ] = useState([]);


    useEffect(() => {
        if (loading) return ;
        axiosSecure.get(`/products?email=${user.email}`)
        .then(res => {
            // console.log(res.data)
            setMyPro(res.data)
        })
    },[axiosSecure, user, loading])

    // const handleDetele = (id) => {
    //     console.log('detele',id)
    //     axiosSecure.detele(`/products/${id}`)
    // }

    const handleUpdate = (id) => {
        console.log('this id ',id)
    }


  return (
    // <div className="">

    // </div>
    <div className="bg-gradient-to-r from-[#FCE7F3] via-[#F8FAFC] to-[#E0F2FE] ">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {/* Title */}
        <div className="mb-5 flex items-center justify-center">
          <h2 className="text-[48px] font-bold text-[#172033]">
            My Products:
            <span className="ml-1 my-text">{mypro.length}</span>
          </h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[850px] border-collapse">
            {/* Header */}
            <thead>
              <tr className="border-b border-gray-200 bg-[#fafafa] text-left">
                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                  Sl No
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                  Image
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                  Product Name
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                  Category
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                    Max Price
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                    Min Price
                </th>

                <th className="px-4 py-3 text-[11px] font-medium text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {mypro.map((product, index) => (
                <tr
                  key={product.id}
                  className="border-b border-gray-100 last:border-none hover:bg-gray-50"
                >
                  {/* Sl No */}
                  <td className="px-4 py-3 text-xs text-gray-600">
                    {index + 1}
                  </td>

                  {/* Image */}
                  <td className="px-4 py-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-8 w-10 rounded object-cover"
                    />
                  </td>

                  {/* Product Name */}
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">
                    {product.title}
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3 text-xs text-gray-600">
                    {product.created_at}
                  </td>

                  {/* Price */}
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">
                    ${product.price_max}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">
                    ${product.price_min}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Link 
                      to={`/update/${product._id}`}
                      onClick={() => handleUpdate(product._id)}
                      className="rounded border border-purple-300 px-2 py-1 text-[10px] font-medium text-purple-600 transition hover:bg-purple-50">
                        Edit
                      </Link>

                      <button
                      // onClick= {() => handleDetele(product._id)}
                      className="rounded border border-red-300 px-2 py-1 text-[10px] font-medium text-red-500 transition hover:bg-red-50">
                        Delete
                      </button>

                      <button className="rounded border border-green-300 px-2 py-1 text-[10px] font-medium text-green-600 transition hover:bg-green-50">
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyProduct;
