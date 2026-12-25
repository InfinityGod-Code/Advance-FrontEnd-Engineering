import "./App.css";
import Parent from "./components/Parent";
import { useState } from "react";
import ThemeContext from "./store/store";
import Navbar from "./components/Navbar";

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <>
      <ThemeContext.Provider value={theme}>
        <div className="App">
          <Navbar />
          <Parent />
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={(e) => {
              setTheme(e.target.checked ? "dark" : "light");
            }}
          />
        </div>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
