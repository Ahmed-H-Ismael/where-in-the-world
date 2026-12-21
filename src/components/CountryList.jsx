import { Link } from "react-router-dom";
function CountryList({ country }) {
  return (
    <Link to={`country/${country.alpha3Code}`}>
      <div className="shadow-lg p-8 mt-4 mb-4 cursor-pointer bg-light-grey-50 dark:bg-dark-blue-900 shadow-indigo-500/40 dark:text-light-grey-50">
        <img
          src={country.flags.png}
          alt={`flags of ${country.name}`}
          loading="lazy"
        />
        <h3 className="text-fz-2 mt-3 mb-3">{country.name}</h3>
        <p className="text-fz-2 mb-1">
          Population: <span className="text-fz-4">{country.population}</span>
        </p>
        <p className="text-fz-2 mb-1">
          Region: <span className="text-fz-4">{country.region}</span>
        </p>
        <p className="text-fz-2 mb-1">
          Capital: <span className="text-fz-4">{country.capital}</span>
        </p>
      </div>
    </Link>
  );
}

export default CountryList;
