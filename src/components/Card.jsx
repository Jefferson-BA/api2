import { Link } from "react-router";

const Card = ({ name, url }) => {
  const id = url.split("/")[6];
  const img = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <div className="card shadow-sm text-center p-3">
      <img src={img} className="card-img-top w-50 mx-auto" />
      <h5 className="mt-3 text-capitalize fw-bold">{name}</h5>
    </div>
  );
};

export default Card;
