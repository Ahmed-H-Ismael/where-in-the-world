import { useFilterData } from "../hooks/useFilterData";

function Option() {
  const { region, setRegion } = useFilterData();
  return (
    <select
      value={region}
      onChange={(e) => setRegion (e.target.value)}
      className=" shadow-lg py-2 px-3 w-auto bg-light-grey-50 text-dark-blue-950 dark:bg-dark-blue-900 dark:text-light-grey-50 dark:placeholder:text-light-grey-50 dark:shadow-none"
    >
      <option value="">Filter by Region</option>
      <option value="Africa">Africa</option>
      <option value="Americas">Americas</option>
      <option value="Asia">Asia</option>
      <option value="Europe">Europe</option>
      <option value="Oceania">Oceania</option>
    </select>
  );
}

export default Option;
