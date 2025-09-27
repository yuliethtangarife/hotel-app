import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import rooms from "../data/rooms.json";

function RoomDetail() {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === parseInt(id));

  if (!room) {
    return (
      <div>
        <Navbar />
        <h2 style={{ padding: "20px" }}>Room not found</h2>
        <Link to="/" style={{ marginLeft: "20px" }}>🔙 Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h1>{room.name}</h1>
        <img
          src={room.image}
          alt={room.name}
          style={{ width: "100%", borderRadius: "8px" }}
        />
        <p style={{ marginTop: "20px" }}>{room.description}</p>
        <p>
          <strong>Price:</strong> ${room.price} per night
        </p>
        <button
          style={{
            padding: "10px",
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default RoomDetail;
