import clsx from "clsx";
import { Sun, Moon } from "lucide-react";

export default function DarkTheme({ toggled, setToggle }) {
  const btnClassSun = clsx("sun", toggled === "light" ? "btn-off" : "btn-on");
  const btnClassMoon = clsx("moon", toggled === "dark" ? "btn-off" : "btn-on");
  return (
    <div className="dark-light-themes">
      <button
        className={btnClassSun}
        onClick={() => setToggle("light")}
        type="button"
        aria-label="Activer le theme sombre"
        disabled={toggled === "light"}
      >
        <Sun className="icon-sun" />
      </button>
      <button
        className={btnClassMoon}
        onClick={() => setToggle("dark")}
        type="button"
        aria-label="Activer le theme clair"
        disabled={toggled === "dark"}
      >
        <Moon className="icon-moon" />
      </button>
    </div>
  );
}
