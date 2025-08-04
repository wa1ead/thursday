import "./Card.css";

function Card({ image, titre }) {
  return (
    <div className="card">
      <img src={image} alt="" className="twitter-logo" />
      <h2>{titre}</h2>
    </div>
  );
}

export default Card;
