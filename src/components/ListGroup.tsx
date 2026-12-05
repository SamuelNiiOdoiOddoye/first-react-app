function ListGroup() {
  const GhanaRegionalCities = ["Accra", "Takoradi", "Kumasi", "Ho", "Tamale"];

  return (
    <>
      <h1>List</h1>
      <ul className="list-group">
        {GhanaRegionalCities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
