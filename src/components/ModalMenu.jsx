import clsx from "clsx";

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
      <button className="close-btn" onClick={() => setIsMenuOPen(!isMenuOPen)}>
        X
      </button>
    </div>
  );
}
