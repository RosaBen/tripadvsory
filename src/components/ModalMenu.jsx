import { Sun, Moon } from "lucide-react";

export default function ModalMenu({ tabs, links, isMenuOPen, setIsMenuOPen }) {
  const tabList = tabs.map((tab) => {
    const IconComponent = tab.icon;
    return (
      <button key={tab.id}>
        <span>
          <IconComponent className="icon" />
        </span>
        {tab.label}
      </button>
    );
  });

  const linkList = links.map((link) => {
    const IconComponent = link.icon;
    return (
      <a href="#" key={link.id} target="_blank" rel="noopener noreferrer">
        <span>
          <IconComponent className="icon" />
        </span>
        {link.label}
      </a>
    );
  });

  return (
    <div className="modal-menu">
      <div className="tabList">{tabList}</div>
      <div className="linkList">{linkList}</div>
      <div className="themes-btn">
        <div className="dark-light-themes">
          <button>
            <Sun className="icon" />
          </button>
          <button>
            <Moon className="icon" />
          </button>
        </div>
        <div className="colored-themes">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
      <button className="close-btn" onClick={() => setIsMenuOPen(!isMenuOPen)}>
        X
      </button>
    </div>
  );
}
