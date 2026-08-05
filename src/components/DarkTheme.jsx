import clsx from "clsx";
import { Sun, Moon } from "lucide-react";
export default function DarkTheme({
  activeColoredBtn,
  activateDarkLightTheme,
  setActivateDarkLightTheme,
}) {
  // TODO
  // const btnComponentClass = clsx("icon", );
  return (
    <div className="dark-light-themes">
      <button className="sun">
        <Sun className="icon icon-sun" />
      </button>
      <button className="moon">
        <Moon className="icon icon-moon" />
      </button>
    </div>
  );
}
