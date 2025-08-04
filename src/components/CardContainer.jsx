import React from "react";
import Card from "./Card";
import "./CardContainer.css";

function CardContainer({ cardData }) {
  return (
    <div class="cards-container">
      {cardData.map((value) => (
        <Card image={value.source} titre={value.title} />
      ))}
    </div>
  );
}

export default CardContainer;
