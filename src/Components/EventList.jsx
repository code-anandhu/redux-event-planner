import { useSelector } from "react-redux";
import EventCard from "./EventCard";

const EventList = () => {
  const events = useSelector(state => state.events.events);

  if (events.length === 0) {
    return <p className="text-center text-gray-400">No events added yet.</p>;
  }

  return (
    <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-10">
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
};

export default EventList;

