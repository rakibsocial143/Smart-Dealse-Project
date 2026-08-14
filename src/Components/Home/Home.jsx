import LatestProduct from "../LatestProduct/LatestProduct";
import Banner from "../Banner/Banner";

const latestProduct = fetch("http://localhost:3000/latest-product").then(
  (res) => res.json(),
);

const Home = () => {
  return (
    <div className="">
      <div className="">
        <Banner />
      </div>
      <div className="">
        <LatestProduct latestProduct={latestProduct} />
      </div>
    </div>
  );
};

export default Home;
