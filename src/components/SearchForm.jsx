function SearchForm() {
  return (
    <div style={{ background: "white", padding: "20px", maxWidth: "500px", borderRadius: "8px" }}>
      <h2 style={{ background: "#f44336", color: "white", padding: "10px" }}>Hotel Name</h2>
      <form>
        <div>
          <label>Check In</label>
          <input type="date" />
        </div>
        <div>
          <label>Check Out</label>
          <input type="date" />
        </div>
        <div>
          <label>Adults</label>
          <input type="number" defaultValue={1} min={1} />
        </div>
        <div>
          <label>Kids</label>
          <input type="number" defaultValue={0} min={0} />
        </div>
        <button type="submit" style={{ marginTop: "10px", padding: "10px", background: "#444", color: "white" }}>
          Search Availability
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
