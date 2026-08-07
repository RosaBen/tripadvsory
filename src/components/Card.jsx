import { Heart } from "lucide-react";

export default function Card({ cards }) {
  const displayCards = cards.map((card, index) => {
    return (
      <div className="card" key={index}>
        <img src={card.img} alt={card.title} />
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        <div className="card-btns">
          <button type="button" aria-label="Ajouter aux favoris">
            <Heart className="card-icon" />
          </button>
          <button type="button" aria-label="Découvrir la destination">
            Découvrir
          </button>
        </div>
      </div>
    );
  });
  return <div className="cards"> {displayCards}</div>;
}
