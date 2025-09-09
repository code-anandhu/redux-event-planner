import { useState } from "react";
import { useDispatch } from "react-redux";
import { addEvent, updateEvent } from "../Redux/slices/eventSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const EventForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const events = useSelector(state => state.events.events);
  const existingEvent = events.find(e => e.id === Number(id));

  const [form, setForm] = useState(
    existingEvent || { name: "", date: "", location: "", organizer: "", description: "" }
  );

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (id) {
      dispatch(updateEvent({ ...form, id: Number(id) }));
    } else {
      dispatch(addEvent(form));
    }
    navigate("/");
  };

  return (
    <div className="max-w-lg mx-auto bg-gray-800 p-6 rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-amber-400">
        {id ? "Edit Event" : "Add New Event"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Event Name"
          className="w-full p-3 rounded bg-gray-700 text-white outline-none" />
        <input type="date" name="date" value={form.date} onChange={handleChange}
          className="w-full p-3 rounded bg-gray-700 text-white outline-none" />
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location"
          className="w-full p-3 rounded bg-gray-700 text-white outline-none" />
        <input name="organizer" value={form.organizer} onChange={handleChange} placeholder="Organizer"
          className="w-full p-3 rounded bg-gray-700 text-white outline-none" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description"
          className="w-full p-3 rounded bg-gray-700 text-white outline-none"></textarea>
        <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded">
          {id ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default EventForm;
