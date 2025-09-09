import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden hover:scale-105 transition">
      <div className="p-4">
        <h2 className="text-lg font-bold text-amber-400">{event.name}</h2>
        <p className="text-gray-300">📍 {event.location}</p>
        <p className="text-gray-400">📅 {event.date}</p>
        <Link to={`/event/${event.id}`} className="inline-block mt-3 text-sm text-blue-400 hover:underline">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
