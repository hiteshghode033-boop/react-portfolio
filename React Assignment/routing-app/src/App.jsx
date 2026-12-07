


import {
  BrowserRouter,
  Switch,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import "./App.css";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Switch>

        <Route exact path="/" component={Home} />

        <Route path="/about" component={About} />

        <Route path="/services" component={Services} />

        <Route path="/contact" component={Contact} />

      </Switch>

    </BrowserRouter>
  );
}

export default App;
