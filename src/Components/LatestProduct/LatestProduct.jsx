import { use } from "react";
import Product from "../LatestProduct/Product";
import { AuthContext } from '../../Contexts/AuthContext'


const LatestProduct = ({ latestProduct }) => {
  const latestData = use(latestProduct);
  // const { allPro, setAllPro } = use(AuthContext);
  // setAllPro(latestData)
  // console.log(latestData);

  return (
    <>
    <div className="max-w-7xl mx-auto">
        <h2 className="text-center my-10 text-5xl font-bold text-secondary">
            Recent
            <span className='my-text'>Products</span>
        </h2>
    </div>
      <div className="grid grid-cols-3 gap-5 max-w-7xl mx-auto">
        {latestData.map((products) => (
          <Product key={products._id} products={products} />
        ))}
      </div>
      <div className="max-w-7xl mx-auto my-10 flex justify-center">
        <button className="my-bg px-8 rounded text-white font-semibold py-2">
            Show All
        </button>
      </div>
    </>
  );
};

export default LatestProduct;
