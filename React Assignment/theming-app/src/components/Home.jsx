
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Home() {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`home ${theme}`}>

      <h1>Theming with Context API</h1>

      <h2>Current Theme: {theme}</h2>

      <p>Welcome to my React Application!</p>

      <button onClick={() => toggleTheme()}>
        Toggle Theme
      </button>

      <div className="buttons">
        <button onClick={() => setTheme("light")}>
          Light Theme
        </button>

        <button onClick={() => setTheme("dark")}>
          Dark Theme
        </button>
      </div>

    </div>
  );
}

export default Home;
