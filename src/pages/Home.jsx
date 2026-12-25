import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load events");
        }
        return response.json();
      })
      .then((data) => {
        const sampleEvents = data.slice(0, 6);

        const savedEvents = JSON.parse(localStorage.getItem("events") || "[]");

        setEvents([...savedEvents, ...sampleEvents]);
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong while loading events.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;
  if (events.length === 0) return <p>No events available.</p>;

  return (
    <main className="home">
      <h1>Discover Events</h1>
      <p>Find something exciting to be part of.</p>

      <div className="event-grid">
        {events.map((event) => (
          <Link
            to={`/events/${event.id}`}
            className="event-link"
            key={event.id}
          >
            <article className="event-card">
              <h2>{event.title}</h2>
              <p>{event.description || event.body}</p>
              {event.date && <p>Date: {event.date}</p>}
              <span>View Details →</span>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Home;
