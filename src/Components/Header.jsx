import { Link } from "react-router-dom";
import { GiGlassCelebration } from "react-icons/gi";

const Header = () => {
  return (
    <header className="bg-fuchsia-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold text-gray-300"><GiGlassCelebration className="text-amber-100 w-30 h-10 text-bold"/> Event Planner</h1>
      <nav className="space-x-6">
        <Link to="/" className="hover:text-amber-400">Home</Link>
        <Link to="/add" className="hover:text-amber-400">Add Event</Link>
      </nav>
    </header>
  );
};

export default Header;
