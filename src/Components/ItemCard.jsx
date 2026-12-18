function ItemCard({ name, country, admin1, coords, population }) {
  return (
    <div className="card">
      <div className="card-body">
        <h3>{name}</h3>
        <p><strong>Country:</strong> {country}</p>
        <p><strong>Region/Province:</strong> {admin1}</p>
        <p><strong>Coordinates:</strong> {coords}</p>
        <p><strong>Population:</strong> {population ? population.toLocaleString() : "N/A"}</p>
      </div>
    </div>
  );
}

export default ItemCard;