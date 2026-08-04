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
          <div className="animated-border"></div>
        </header>
      </div>
    </>
  );
}

export default App;
