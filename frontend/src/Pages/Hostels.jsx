import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../Context/AuthContext";
import HostelRoomForm from "../Components/HostelRoomForm";

function Hostels() {
  const { isWarden } = useAuth();
  const [hostels, setHostels] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadHostels = async () => {
    try {
      const { data } = await api.get("/hostels");
      setHostels(data);
      setError("");
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in again."
          : "Could not load hostel rooms"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHostels();
  }, []);

  const handleSave = async (hostel) => {
    try {
      if (editing) {
        await api.put(`/hostels/${editing.id}`, hostel);
      } else {
        await api.post("/hostels", hostel);
      }

      setEditing(null);
      await loadHostels();
      return true;
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only wardens can add or update rooms."
          : "Save failed."
      );
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this hostel room?")) return;

    try {
      await api.delete(`/hostels/${id}`);
      await loadHostels();
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "Only wardens can delete rooms."
          : "Delete failed."
      );
    }
  };

  return (
    <div>
      <h2>Hostel Rooms</h2>

      {error && <p className="error">{error}</p>}

      {isWarden && (
        <HostelRoomForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : hostels.length === 0 ? (
        <p>No hostel rooms available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Room Number</th>
              <th>Block</th>
              <th>Capacity</th>
              <th>Room Type</th>
              {isWarden && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {hostels.map((hostel) => (
              <tr key={hostel.id}>
                <td>{hostel.id}</td>
                <td>{hostel.roomNo}</td>
                <td>{hostel.block}</td>
                <td>{hostel.capacity}</td>
                <td>{hostel.roomType}</td>

                {isWarden && (
                  <td className="row">
                    <button
                      className="secondary"
                      onClick={() => setEditing(hostel)}
                    >
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => handleDelete(hostel.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Hostels;