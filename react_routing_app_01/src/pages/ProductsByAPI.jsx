
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "./Products.css";

function ProductsByAPI () {

  // Step 1: Create state variables

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // Step 2: Fetch products from API

  useEffect(() => {

    // Step 3: Create a function to call API

    const getProducts = async () => {

      try {
        // Call API
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=6"
        );

        // Check API response
        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        // Convert response into JSON
        const data = await response.json();
        console.log(products);
        // Store products in state
        setProducts(data);
      

      } catch (err) {

        // Handle error
        setError(err.message);

      } finally {

        // Stop loading
        setLoading(false);

      }
    };

    // Call the function
    getProducts();

  }, []);


  // Step 4: Display products

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Our Products
          
        </h2>


        {/* Loading Message */}

        {loading && <h4 className="text-center">Loading Products...</h4>}


        {/* Error Message */}

        {error && <h4 className="text-danger text-center">{error}</h4>}


        {/* Product List */}

        <div className="row">

          {products.map((product) => (

            <div className="col-md-4 mb-4" key={product.id}>

              <div className="card product-card h-100">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.title}
                />

                <div className="card-body text-center">

                  <h5 className="card-title">
                    {product.title}
                  </h5>

                  <p className="text-muted">
                    {product.category}
                  </p>

                  <p className="text-muted">
                    ⭐⭐{product.rating.rate}⭐⭐
                  </p>


                  <h5>₹{product.price}</h5>

                  <button className="btn btn-primary">
                    Buy Now
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default ProductsByAPI;
