// Packages
import { useState } from "react";
import clsx from "clsx";

// import Components
import ModalMenu from "./components/ModalMenu";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel.jsx";
import Card from "./components/Card.jsx";
import Comments from "./components/Comments.jsx";

// Import styles/fonts
import "./assets/styles/fonts.css";
import "./assets/styles/reset.css";
import "./assets/styles/index.css";
import "./assets/styles/header.css";
import "./assets/styles/modalMenu.css";
import "./assets/styles/themes.css";
import "./assets/styles/cards.css";
import "./assets/styles/comments.css";

// import scripts
import { tabs, links, sliderImages, comments } from "./assets/scripts/data.js";

// import Images/Icons
import logo from "./assets/icons/logo.jpg";
import redLogo from "./assets/icons/logo-theme-red.png";
import blueLogo from "./assets/icons/logo-theme-blue.png";
import { Menu } from "lucide-react";

// APP
function App() {
  const [isMenuOPen, setIsMenuOPen] = useState(false);
  const [activeColoredBtn, setActiveColoredBtn] = useState("green-theme");
  const [isToggled, setIsToggled] = useState("light");
  const [selectedRating, setSelectedRating] = useState([]);

  const hideMenuBtnClass = clsx(
    isMenuOPen ? "hide-menu-btn" : "menu-btn show-menu-btn",
  );

  const containerClass = clsx(
    "container",
    isToggled === "dark"
      ? `dark-theme ${activeColoredBtn}-dark`
      : `light-theme ${activeColoredBtn}`,
  );

  let imgSrc;
  switch (activeColoredBtn) {
    case "red-theme":
      imgSrc = redLogo;
      break;

    case "blue-theme":
      imgSrc = blueLogo;
      break;

    default:
      imgSrc = logo;
  }

  const handleChange = (e) => {
    const rating = Number(e.target.value);

    setSelectedRating((prev) =>
      e.target.checked
        ? [...prev, rating]
        : prev.filter((rate) => rate !== rating),
    );
  };

  const filteredComments =
    selectedRating.length === 0
      ? comments
      : comments.filter((com) => selectedRating.includes(com.rating));

  return (
    <>
      <div className={containerClass}>
        <header>
          <div className="brand">
            <img src={imgSrc} alt="tripadvsory logo" />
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
                activeColoredBtn={activeColoredBtn}
                setActiveColoredBtn={setActiveColoredBtn}
                toggled={isToggled}
                setToggle={setIsToggled}
              />
            )}
          </div>
          <div className="animated-border"></div>
        </header>
        <main>
          <section className="carousel">
            <h2>Partir en Voyage</h2>
            <Carousel images={sliderImages} />
          </section>
          <section className="cards-container">
            <h2>Destinations</h2>
            <Card cards={sliderImages} />
          </section>
          <section className="comments-container">
            <h2>Derniers Commentaires</h2>
            <div className="stars-filter">
              <label>
                <input
                  type="checkbox"
                  name="stars"
                  id="three-star"
                  value={3}
                  className="comment-filter"
                  checked={selectedRating.includes(3)}
                  onChange={handleChange}
                />
                3 étoiles
              </label>
              <label>
                <input
                  type="checkbox"
                  name="stars"
                  id="two-star"
                  value={2}
                  className="comment-filter"
                  checked={selectedRating.includes(2)}
                  onChange={handleChange}
                />
                2 étoiles
              </label>
              <label>
                <input
                  type="checkbox"
                  name="stars"
                  id="one-star"
                  value={1}
                  className="comment-filter"
                  checked={selectedRating.includes(1)}
                  onChange={handleChange}
                />
                1 étoiles
              </label>
            </div>
            <Comments comments={filteredComments} />
          </section>
        </main>
      </div>
    </>
  );
}

export default App;
