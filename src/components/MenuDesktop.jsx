import LinkList from "./LinkList";
import DarkTheme from "./DarkTheme";
import ColorTheme from "./ColorTheme";
import TabList from "./TabList";

export default function MenuDesktop({
  links,
  toggled,
  setToggle,
  activeColoredBtn,
  setActiveColoredBtn,
  tabs,
  logoImg,
}) {
  return (
    <>
      <div className="top-container">
        <div className="brand">
          <img src={logoImg} alt="tripadvsory logo" />
          <h1>tripadvsory</h1>
        </div>
        <div className="left-container">
          <LinkList links={links} />
          <DarkTheme toggled={toggled} setToggle={setToggle} />
          <ColorTheme
            activeColoredBtn={activeColoredBtn}
            setActiveColoredBtn={setActiveColoredBtn}
          />
        </div>
      </div>
      <TabList tabs={tabs} />
    </>
  );
}
