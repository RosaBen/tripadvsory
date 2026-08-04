// Packages
import { Menu } from "lucide-react";
import clsx from "clsx";

// import Components
import ModalMenu from "./components/ModalMenu";
import Navbar from "./components/Navbar";

// Import styles/fonts
import "./assets/styles/fonts.css";
import "./assets/styles/reset.css";
import "./assets/styles/index.css";
import "./assets/styles/header.css";
import "./assets/styles/modalMenu.css";

// import scripts
import { tabs, links } from "./assets/scripts/data.js";

// import Images/Icons
import logo from "./assets/icons/logo.jpg";
import { useState } from "react";
import { Form } from "lucide-react";

function App() {
  const [isMenuOPen, setIsMenuOPen] = useState(false);

  const hideMenuBtnClass = clsx(
    isMenuOPen ? "hide-menu-btn" : "menu-btn show-menu-btn",
  );

  return (
    <>
      <div className="container light-theme-green light-theme">
        <header>
          <div className="brand">
            <img src={logo} alt="tripadvsory logo" />
            <h1>tripadvsory</h1>
          </div>
          <div className="navbar-menu">
            <button
              className={hideMenuBtnClass}
              onClick={() => setIsMenuOPen(!isMenuOPen)}
            >
              <Menu />
            </button>
            {isMenuOPen && (
              <ModalMenu
                tabs={tabs}
                links={links}
                isMenuOPen={isMenuOPen}
                setIsMenuOPen={setIsMenuOPen}
              />
            )}
          </div>
          <div className="animated-border"></div>
        </header>
      </div>
    </>
  );
}

export default App;
