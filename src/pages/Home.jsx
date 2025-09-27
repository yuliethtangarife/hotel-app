import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import rooms from "../data/rooms.json";

function Home() {
  return (
    <div>
      <Navbar />
      <div
        style={{
          backgroundImage: "url('https://picsum.photos/1400/700?hotel')",
          backgroundSize: "cover",
          minHeight: "100vh",
          padding: "20px",
        }}
      >
        <h1 style={{ color: "white", textAlign: "center" }}>Available Rooms</h1>
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          {rooms.map((room) => (
            <div
              key={room.id}
              style={{
                background: "white",
                padding: "10px",
                borderRadius: "8px",
                width: "300px",
              }}
            >
              <img
                src={room.image}
                alt={room.name}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <h3>{room.name}</h3>
              <p>{room.description.substring(0, 50)}...</p>
              <p>
                <strong>${room.price}</strong> / night
              </p>
              <Link
                to={`/room/${room.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 12px",
                  background: "#f44336",
                  color: "white",
                  borderRadius: "5px",
                  textDecoration: "none",
                }}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
