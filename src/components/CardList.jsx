import Card from "./Card";

const CardList = ({ items }) => {
  return (
    <div className="row g-4">
      {items.map((p) => (
        <div key={p.name} className="col-md-3">
          <Card name={p.name} url={p.url} />
        </div>
      ))}
    </div>
  );
};

export default CardList;
