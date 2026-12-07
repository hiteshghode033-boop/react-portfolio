
import  { lazy, Suspense } from "react";
import "./App.css";
import "./index.css";

import Navbar from "./components/Navbar";
import About from "./components/About";

const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  return (
    <>
      <Navbar />
      <About />

      <Suspense fallback={<p>Loading...</p>}>
        <Projects />
        <Skills />
        <Resume />
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
