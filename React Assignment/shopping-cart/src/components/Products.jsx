
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { dispatch } = useContext(CartContext);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  function addToCart(product) {
    dispatch({
      type: "ADD_ITEM",
      payload: product
    });
  }

  return (
    <div>
      <h2>Our Products</h2>

      <div className="products">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
