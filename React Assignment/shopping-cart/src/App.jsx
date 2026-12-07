
import Products from "./components/Products";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="container">
      <h1>Shopping Cart Application</h1>

      <Products />

      <hr />

      <Cart />
    </div>
  );
}

export default App;
