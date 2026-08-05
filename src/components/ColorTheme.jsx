export default function ColorTheme({ activeColoredBtn, setActiveColoredBtn }) {
  return (
    <div className="colored-themes">
      <button
        value="red"
        id="red"
        onClick={() => setActiveColoredBtn("red-theme")}
        type="button"
        aria-label="Activer le theme rouge"
      ></button>
      <button
        value="green"
        id="green"
        onClick={() => setActiveColoredBtn("green-theme")}
        type="button"
        aria-label="Activer le theme vert"
      ></button>
      <button
        value="blue"
        id="blue"
        onClick={() => setActiveColoredBtn("blue-theme")}
        type="button"
        aria-label="Activer le theme bleu"
      ></button>
    </div>
  );
}
