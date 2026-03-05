import { useEffect, useState } from "react";

const Store = () => {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const fetchProductIDs = async () => {
      const response = await fetch("https://fakestoreapi.com/carts/2");

      const data = await response.json();

      const productIDs = data.products.map((product) => product.productId); //Stores "Id" of each product in an

      productIDs.map(async (id) => {
        const response2 = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        const data2 = await response2.json(); //await helps in returning the resolved value else, if await wasn't there, it would have been a promise as mentioned in the OR code

        setProductList((prev) => [...prev, data2]);
      });

      //   OR using Promise.all method

      //   let productRequests = productIDs.map((id) => {
      //     return fetch(`https://fakestoreapi.com/products/${id}`).then((res) =>
      //       res.json()
      //     );
      //   });

      //   let productResults = await Promise.all(productRequests);

      //   setProductList(productResults);
    };

    fetchProductIDs();
  }, []);

  const EachProduct = ({ product }) => {
    return (
      <div className="product">
        <span className="product-title">{product.title}</span>
        <img className="image" src={product.image} />
        <span>
          <div className="product-price">Price: {product.price}</div>
          <div className="product-rating">Rating: {product.rating.rate}</div>
        </span>
      </div>
    );
  };

  return (
    <div className="product-list">
      {productList.map((product, index) => {
        return <EachProduct key={index} product={product} />;
      })}
    </div>
  );
};

export default Store;
