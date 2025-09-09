import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteEvent } from "../Redux/slices/eventSlice";

const eventDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const event = useSelector(state => state.events.events.find(e => e.id === Number(id)));

  if (!event) {
    return <p className="text-center text-gray-400 mt-10">Event not found.</p>;
  }

  const handleDelete = () => {
    dispatch(deleteEvent(event.id));
    navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg mt-10 text-white">
      <h2 className="text-3xl font-bold text-amber-400 mb-4">{event.name}</h2>
      <p className="text-gray-300 mb-2">📍 Location: {event.location}</p>
      <p className="text-gray-300 mb-2">📅 Date: {event.date}</p>
      <p className="text-gray-300 mb-2">👤 Organizer: {event.organizer}</p>
      <p className="text-gray-400 mb-4">{event.description}</p>

      <div className="flex gap-4">
        <Link to={`/edit/${event.id}`} className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
          Edit
        </Link>
        <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded">
          Delete
        </button>
      </div>
    </div>
  );
};

export default eventDetailsPage;
