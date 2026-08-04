export default function ColorTheme({ activeColoredBtn, setActiveColoredBtn }) {
  return (
    <div className="colored-themes">
      <button
        value="red"
        id="red"
        onClick={() => setActiveColoredBtn("red-theme")}
      ></button>
      <button
        value="green"
        id="green"
        onClick={() => setActiveColoredBtn("green-theme")}
      ></button>
      <button
        value="blue"
        id="blue"
        onClick={() => setActiveColoredBtn("blue-theme")}
      ></button>
    </div>
  );
}
