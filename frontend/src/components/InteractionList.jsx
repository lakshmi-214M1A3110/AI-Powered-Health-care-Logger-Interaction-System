import { useEffect, useState } from "react";
import API from "../services/api";

const InteractionList = () => {
  const [interactions, setInteractions] = useState([]);

  const fetchInteractions = async () => {
    try {
      const response = await API.get("/interactions/");
      setInteractions(response.data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/interactions/${id}`);
      alert("Interaction deleted successfully");
      fetchInteractions();
    } catch (error) {
      console.log("Delete Error:", error);
      alert("Error deleting interaction");
    }
  };

  useEffect(() => {
    const loadInteractions = async () => {
      await fetchInteractions();
    };

    void loadInteractions();
  }, []);

  return (
    <div className="card history-card">
      <h2>Interaction History</h2>

      {interactions.length === 0 ? (
        <div className="empty-state">
          <p>No interactions logged yet</p>
        </div>
      ) : (
        <div className="history-list">
          {interactions.map((item) => (
            <div key={item.id} className="history-item">
              <h3>{item.doctor}</h3>
              <p><b>Hospital:</b> {item.hospital}</p>
              <p><b>Topic:</b> {item.topics_discussed}</p>
              <p><b>Sentiment:</b> {item.sentiment}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InteractionList;