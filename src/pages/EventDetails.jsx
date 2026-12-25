import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem("events") || "[]");

    const savedEvent = savedEvents.find((item) => String(item.id) === id);

    if (savedEvent) {
      setEvent(savedEvent);
      setLoading(false);
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Event not found");
        }
        return response.json();
      })
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not find this event.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading event...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="event-details">
      <Link to="/">← Back to Events</Link>

      <h1>{event.title}</h1>
      <p>{event.description || event.body}</p>

      {event.date && <p>Date: {event.date}</p>}

      <p>Event ID: {event.id}</p>
    </main>
  );
}

export default EventDetails;
