// Packages
import { useState, useEffect, useRef } from "react";
import clsx from "clsx";

// import Components
import ModalMenu from "./components/ModalMenu";
import MenuDesktop from "./components/MenuDesktop.jsx";
import Carousel from "./components/Carousel.jsx";
import Card from "./components/Card.jsx";
import Comments from "./components/Comments.jsx";
import TabList from "./components/TabList.jsx";

// Import styles/fonts
import "./assets/styles/fonts.css";
import "./assets/styles/reset.css";
import "./assets/styles/index.css";
import "./assets/styles/header.css";
import "./assets/styles/modalMenu.css";
import "./assets/styles/themes.css";
import "./assets/styles/cards.css";
import "./assets/styles/comments.css";
import "./assets/styles/newsletter.css";
import "./assets/styles/responsive.css";

// import scripts
import {
  tabs,
  links,
  sliderImages,
  comments,
  forbiddenDomains,
} from "./assets/scripts/data.js";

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
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [newsletterLocked, setNewsletterLocked] = useState(() => {
    return localStorage.getItem("newsletterLocked") === "true";
  });

  const newsMessage = document.querySelector(".messages");
  const hideMenuBtnClass = clsx(
    isMenuOPen ? "hide-menu-btn" : "menu-btn show-menu-btn",
  );

  const containerClass = clsx(
    "container",
    isToggled === "dark"
      ? `dark-theme ${activeColoredBtn}-dark`
      : `light-theme ${activeColoredBtn}`,
  );

  const formClass = clsx("newsletter", isVisible && "newsletter--visible");

  const filteredComments =
    selectedRating.length === 0
      ? comments
      : comments.filter((com) => selectedRating.includes(com.rating));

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

  function handleChange(e) {
    const rating = Number(e.target.value);

    setSelectedRating((prev) =>
      e.target.checked
        ? [...prev, rating]
        : prev.filter((rate) => rate !== rating),
    );
  }

  function validateEmail(e) {
    const value = e.target.value;
    setEmail(value);
    const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    const forbiddens = forbiddenDomains.some((dom) =>
      value.toLowerCase().endsWith(dom.toLowerCase()),
    );
    if (!regex.test(value) || forbiddens) {
      newsMessage.style.display = "block";
      setError("Entrez un email valide");
    } else {
      newsMessage.style.display = "none";
      setError("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (error) return;
    newsMessage.style.display = "block";
    setSuccess("Merci de vous être abonné");
    setEmail("");
    setIsVisible(false);
    setNewsletterLocked(true);
    localStorage.setItem("newsletterLocked", "true");
    setTimeout(() => {
      newsMessage.style.display = "none";
    }, 2000);
  }

  useEffect(() => {
    if (newsletterLocked) {
      setIsVisible(false);
      return;
    }

    const onscroll = () => {
      setIsVisible(window.scrollY >= 300);
    };

    onscroll();
    window.addEventListener("scroll", onscroll);

    return () => {
      window.removeEventListener("scroll", onscroll);
    };
  }, [newsletterLocked]);

  return (
    <>
      <div className={containerClass}>
        <header>
          <div className="header-mobile">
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
          </div>
          <div className="header-desktop">
            <MenuDesktop
              links={links}
              toggled={isToggled}
              setToggle={setIsToggled}
              activeColoredBtn={activeColoredBtn}
              setActiveColoredBtn={setActiveColoredBtn}
              tabs={tabs}
              logoImg={imgSrc}
            />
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
          <aside className="newsletter-container">
            <form className={formClass} onSubmit={handleSubmit} ref={ref}>
              <label>
                Inscription à la newsletter
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={email}
                  placeholder="user@user.mail"
                  onChange={validateEmail}
                />
              </label>
              <div className="form-btns">
                <button type="submit" className="submit-btn">
                  Valider
                </button>
                <button
                  className="close-news-btn"
                  onClick={() => {
                    setIsVisible(false);
                    setNewsletterLocked(true);
                    localStorage.setItem("newsletterLocked", "true");
                  }}
                >
                  X
                </button>
              </div>
            </form>
            <div className="messages">
              {error && (
                <p style={{ color: "red" }} className="msg">
                  {error}
                </p>
              )}
              {success && (
                <p style={{ color: "green" }} className="msg">
                  {success}
                </p>
              )}
            </div>
          </aside>
        </main>
      </div>
    </>
  );
}

export default App;
