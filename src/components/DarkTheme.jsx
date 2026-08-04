import { Sun, Moon } from "lucide-react";
export default function DarkTheme() {
  return (
    <div className="dark-light-themes">
      <button>
        <Sun className="icon" />
      </button>
      <button>
        <Moon className="icon" />
      </button>
    </div>
  );
}
