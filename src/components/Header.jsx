import { useCountries } from "../context/useCountries";
import { MdOutlineDarkMode } from "react-icons/md";
import { Link } from "react-router-dom";
function Header() {
  const { theme, toggleDarkMode } = useCountries();
  return (
    <header className="container flex justify-between py-4 bg-light-grey-50 dark:bg-dark-blue-900 shadow-lg shadow-indigo-500/40 dark:text-light-grey-50 dark:shadow-none">
      <h1 className="text-fz-3 text-light-grey-950 dark:text-light-grey-50">
        <Link to="/">Where in the World</Link>
      </h1>
      <div>
        <button
          onClick={toggleDarkMode}
          type="button"
          className="flex items-center gap-2 text-fz-2 "
        >
          <MdOutlineDarkMode />
          <span> {theme === "light" ? "Dark Mode" : "Light Mode"}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
