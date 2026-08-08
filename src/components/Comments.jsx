import { Star } from "lucide-react";

export default function Comments({ comments }) {
  const allComments = comments.map((com, index) => {
    let ratingCom = com.rating;
    let spanStar = [];
    for (let i = 0; i < ratingCom; i++) {
      let keyIndex = `star${i}`;
      spanStar.push(<Star className="icon-rating" key={keyIndex} />);
    }
    return (
      <div className="comment" key={index}>
        <h3>{com.title}</h3>
        <div className="ratings">{spanStar}</div>
        <p>{com.comment}</p>
      </div>
    );
  });

  return <div className="comments">{allComments}</div>;
}

// (isChecked, setIsChecked);
