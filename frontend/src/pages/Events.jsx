import { useEffect, useState } from "react";
import API from "../api/api";

const Events = () => {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      const res = await API.get("/events");

      setEvents(res.data.events);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">All Events</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event._id} className="bg-white p-5 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-2">{event.name}</h2>

            <p className="mb-2">
              Date: {new Date(event.date).toLocaleDateString()}
            </p>

            <p>Available Seats: {event.availableSeats}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
