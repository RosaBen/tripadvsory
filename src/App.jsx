// React
import { Menu } from "lucide-react";

// import Components
import Navbar from "./components/Navbar";

// Import styles
import "./assets/styles/reset.css";
import "./assets/styles/index.css";
import "./assets/styles/header.css";

// import Images/Icons
import logo from "./assets/icons/logo.jpg";

function App() {
  return (
    <>
      <div className="container light-theme-green light-theme">
        <header>
          <div className="brand">
            <img src={logo} alt="tripadvsory logo" />
            <h1>tripadvsory</h1>
          </div>
          <button className="menu-btn">
            <Menu />
          </button>
          <div className="animated-border"></div>
        </header>
      </div>
    </>
  );
}

export default App;
