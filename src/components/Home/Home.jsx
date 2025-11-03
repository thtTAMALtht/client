import { Suspense } from "react";
import LatestProducts from "../LatestProducts/LatestProducts";

const latestProductsPromise = fetch(
  "http://localhost:5000/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <h2 className="text-center">Latest Products</h2>
      <Suspense fallback={<p>loading........</p>}>
        <LatestProducts
          latestProductsPromise={latestProductsPromise}
        ></LatestProducts>
      </Suspense>
    </div>
  );
};

export default Home;
