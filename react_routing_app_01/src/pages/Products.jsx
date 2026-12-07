
import Navbar from "../components/Navbar";
import "./Products.css";

function Products() {

  const products = [
    {
      id: 1,
      name: "boAt Headphones",
      category: "Electronics",
      price: 1599,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      category: "Electronics",
      price: 2999,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Sports Shoes",
      category: "Fashion",
      price: 2099,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Our Products
        </h2>

        <div className="row">

          {products.map((product) => (

            <div className="col-md-4 mb-4" key={product.id}>

              <div className="card product-card">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body text-center">

                  <h5 className="card-title">
                    {product.name}
                  </h5>

                  <p className="text-muted">
                    {product.category}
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

export default Products;
