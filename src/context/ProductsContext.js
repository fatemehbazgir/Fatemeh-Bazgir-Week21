import { createContext, useContext, useEffect, useState } from "react";
import api from "../configs/api";

const ProductsContext = createContext();

function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((error) => console.log(error.message));
  }, []);

  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  );
}

const useProducts = () => {
  const products = useContext(ProductsContext);
  return products;
};

const useProductsDetails = (id) => {
  const products = useContext(ProductsContext);
  const result = products.find((product) => (product.id === id));
  return result;
};
export default ProductsProvider;

export { useProducts ,useProductsDetails};
