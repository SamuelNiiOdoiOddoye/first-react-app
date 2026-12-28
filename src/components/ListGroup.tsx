function ListGroup() {
  let GhRegCities = ["Accra", "Takoradi", "Kumasi", "Ho", "Tamale"];
  let GhRegions: string[] = [];

  const emptyRegions =
    GhRegions.length === 0 ? (
      <p> No regions were found.</p>
    ) : (
      <ul className="list-group">
        {GhRegions.map((Region) => (
          <li key={Region}>{Region}</li>
        ))}
      </ul>
    );

  return (
    <>
      <h1>List of regions</h1>

      {emptyRegions}

      <h1>List of cities</h1>
      <ul className="list-group">
        {GhRegCities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
