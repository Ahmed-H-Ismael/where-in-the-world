import { useCountries } from "../context/useCountries";
import { useFilterData } from "../hooks/useFilterData";
import { useMemo } from "react";
import CountryList from "./CountryList";
import Loader from "./Loader";
import RegionFilter from "./RegionFilter";
import SearchBar from "./SearchBar";

function Main() {
  const { countries, isLoading, error } = useCountries();
  const { query, region } = useFilterData();
  const filterCountry = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) &&
        (c.region === region || region === ""),
    );
  }, [countries, query, region]);
  return (
    <div className="container mt-10">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <SearchBar />
        <RegionFilter />
      </div>
      {isLoading && <Loader />}
      {error && <p>{error}</p>}
      {!isLoading && !error && filterCountry.length === 0 && (
        <p className="mt-8">No countries found</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filterCountry.map((country) => (
          <CountryList country={country} key={country.alpha3Code} />
        ))}
      </div>
    </div>
  );
}

export default Main;
