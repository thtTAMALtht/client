import { use } from "react";
import ProductCard from "../ProductCard/ProductCard";

const LatestProducts = ({ latestProductsPromise }) => {
  const latestProducts = use(latestProductsPromise);
  
  return (

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {latestProducts.map((product) => (
          <ProductCard 
          key={product._id} 
          product={product}>
          </ProductCard>
        ))}
      </div>
  );
};

export default LatestProducts;
