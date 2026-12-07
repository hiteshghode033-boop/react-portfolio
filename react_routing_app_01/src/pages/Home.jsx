//import ControlledForm from "../components/ControlledForm";
import Navbar from "../components/Navbar";
import ReactHookForm from "../components/ReactHookForm";
import ControlledForm from "../components/ControlledForm";
//import Greet from "./Greet";
import "./Home.css";
import UncontrolledForm from "../components/UncontrolledForm";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <h1>Welcome to ShopKart!</h1>

        {/* <p>
          Discover amazing products at the best prices.
        </p>

        <a href="/products" className="btn btn-primary">
          Shop Now
        </a>
      </section>

      <section className="extra_component">

        <Greet sname="Rahul"/> */}


        {/* <ControlledForm/> */}
        {/* <UncontrolledForm/> */}
        <ReactHookForm/>

      </section>



    </>
  );
}

export default Home;