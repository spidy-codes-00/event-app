import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Event title is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!date) {
      newErrors.date = "Please select a date";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newEvent = {
        id: Date.now(),
        title,
        description,
        date,
      };

      const savedEvents = JSON.parse(localStorage.getItem("events") || "[]");

      localStorage.setItem(
        "events",
        JSON.stringify([...savedEvents, newEvent]),
      );

      alert("Event created successfully!");

      navigate("/");
    }
  }

  return (
    <main className="create-page">
      <h1>Create an Event</h1>
      <p>Share something exciting with others.</p>

      <form onSubmit={handleSubmit}>
        <label>Event Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter event title"
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your event"
        />
        {errors.description && <p className="error">{errors.description}</p>}

        <label>Event Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {errors.date && <p className="error">{errors.date}</p>}

        <button type="submit">Create Event</button>
      </form>
    </main>
  );
}

export default CreateEvent;
