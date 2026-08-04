import { Sun, Moon } from "lucide-react";
export default function DarkTheme() {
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
