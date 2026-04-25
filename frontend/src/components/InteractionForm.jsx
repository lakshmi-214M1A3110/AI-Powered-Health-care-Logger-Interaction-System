import { useState } from "react";
import API from "../services/api";

const InteractionForm = () => {
  const [form, setForm] = useState({
    doctor: "",
    hospital: "",
    interaction_type: "",
    interaction_date: "",
    attendees: "",
    topics_discussed: "",
    materials_shared: "",
    samples_distributed: "",
    sentiment: "Neutral",
    outcomes: "",
    follow_up_actions: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await API.post("/interactions/", form);

      alert("Interaction Saved Successfully");

      setForm({
        doctor: "",
        hospital: "",
        interaction_type: "",
        interaction_date: "",
        attendees: "",
        topics_discussed: "",
        materials_shared: "",
        samples_distributed: "",
        sentiment: "Neutral",
        outcomes: "",
        follow_up_actions: "",
      });
    } catch (error) {
      console.log(error.response?.data);
      alert("Error saving interaction");
    }
  };

  return (
    <div className="card">
      <h2>Log Interaction</h2>

      <input
        type="text"
        name="doctor"
        placeholder="Doctor Name"
        value={form.doctor}
        onChange={handleChange}
      />

      <input
        type="text"
        name="hospital"
        placeholder="Hospital Name"
        value={form.hospital}
        onChange={handleChange}
      />

      <select
        name="interaction_type"
        value={form.interaction_type}
        onChange={handleChange}
      >
        <option value="">Select Interaction Type</option>
        <option value="Meeting">Meeting</option>
        <option value="Call">Call</option>
        <option value="Visit">Visit</option>
        <option value="Follow-up">Follow-up</option>
      </select>

      <input
        type="datetime-local"
        name="interaction_date"
        value={form.interaction_date}
        onChange={handleChange}
      />

      <input
        type="text"
        name="attendees"
        placeholder="Attendees"
        value={form.attendees}
        onChange={handleChange}
      />

      <textarea
        name="topics_discussed"
        placeholder="Topics Discussed"
        value={form.topics_discussed}
        onChange={handleChange}
      />

      <input
        type="text"
        name="materials_shared"
        placeholder="Materials Shared"
        value={form.materials_shared}
        onChange={handleChange}
      />

      <input
        type="text"
        name="samples_distributed"
        placeholder="Samples Distributed"
        value={form.samples_distributed}
        onChange={handleChange}
      />

      <div className="sentiment-buttons">
        <button
          type="button"
          className={form.sentiment === "Positive" ? "active" : ""}
          onClick={() =>
            setForm({ ...form, sentiment: "Positive" })
          }
        >
          😊 Positive
        </button>

        <button
          type="button"
          className={form.sentiment === "Neutral" ? "active" : ""}
          onClick={() =>
            setForm({ ...form, sentiment: "Neutral" })
          }
        >
          😐 Neutral
        </button>

        <button
          type="button"
          className={form.sentiment === "Negative" ? "active" : ""}
          onClick={() =>
            setForm({ ...form, sentiment: "Negative" })
          }
        >
          😡 Negative
        </button>
      </div>

      <textarea
        name="outcomes"
        placeholder="Outcomes"
        value={form.outcomes}
        onChange={handleChange}
      />

      <textarea
        name="follow_up_actions"
        placeholder="Follow-up Actions"
        value={form.follow_up_actions}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Save Interaction
      </button>
    </div>
  );
};

export default InteractionForm;