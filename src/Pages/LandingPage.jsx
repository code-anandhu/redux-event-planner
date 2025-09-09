import SearchBar from "../Components/SearchBar";
import EventList from "../Components/EventList";
import { GiGlassCelebration } from "react-icons/gi";

const LandingPage = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      {/* Hero Section */}
      <div
        className="h-[60vh] flex flex-col justify-center items-center bg-cover bg-center"
        style={{ backgroundImage: `url("https://images.unsplash.com/photo-1653821355692-03666613499f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGV2ZW50JTIwcGxhbm5pbmd8ZW58MHx8MHx8fDA%3D")` }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
         <GiGlassCelebration className="w-15 h-15 text-yellow-500"/>  Event <span className="text-amber-400">Planner</span>
        </h1>
        <p className="text-lg text-gray-200">Organize and track your events easily</p>
      </div>

      <SearchBar />
      <EventList />
    </div>
  );
};

export default LandingPage;
