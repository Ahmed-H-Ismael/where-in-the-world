import { IoIosSearch } from "react-icons/io";
import { useFilterData } from "../hooks/useFilterData";
function Search() {
  const { query, setQuery } = useFilterData();
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mb-8 md:mb-0 w-full md:w-72 flex items-center relative "
    >
      <span className="absolute left-2 top-3 dark:text-light-grey-50">
        <IoIosSearch />
      </span>
      <input
        aria-label="search for a country"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        placeholder="search for a country"
        className="shadow-lg py-2 px-9 w-full bg-light-grey-50 text-dark-grey-950 dark:bg-dark-blue-900 dark:text-light-grey-50 dark:placeholder:text-light-grey-50"
      />
    </form>
  );
}

export default Search;
