import TabList from "./TabList";
import LinkList from "./LinkList";
import DarkTheme from "./DarkTheme";
import ColorTheme from "./ColorTheme";

export default function ModalMenu({
  tabs,
  links,
  isMenuOPen,
  setIsMenuOPen,
  activeColoredBtn,
  setActiveColoredBtn,
  toggled,
  setToggle,
}) {
  return (
    <div className="modal-menu">
      <TabList tabs={tabs} />
      <LinkList links={links} />

      <div className="themes-btn">
        <DarkTheme
          activeColoredBtn={activeColoredBtn}
          toggled={toggled}
          setToggle={setToggle}
        />
        <ColorTheme
          activeColoredBtn={activeColoredBtn}
          setActiveColoredBtn={setActiveColoredBtn}
        />
      </div>
      <button className="close-btn" onClick={() => setIsMenuOPen(!isMenuOPen)}>
        X
      </button>
    </div>
  );
}
