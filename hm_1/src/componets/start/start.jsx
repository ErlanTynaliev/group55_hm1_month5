import "./start.css";
import batImage from "../../assets/bat.jpg";
const CardInfo = {
  title: "Metal Bat",
  text: "S-Class: Rank-15",
  image: batImage,
};

function Card() {
  return (
    <div className="card">
      <img src={CardInfo.image} alt={CardInfo.title} className="" />
      <h1>{CardInfo.title}</h1>
      <p>{CardInfo.text}</p>
    </div>
  );
}

export default Card;
