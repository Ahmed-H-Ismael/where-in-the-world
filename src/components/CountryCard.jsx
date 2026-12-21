import { Link, useNavigate } from "react-router-dom";
import { useCountries } from "../context/useCountries";
import Loader from "./Loader";
import Button from "./Button";

function CountryCard({ country }) {
  const { countries, isLoading } = useCountries();
  const navigate = useNavigate();
  function backBtn() {
    navigate("/");
  }
  if (isLoading) return <Loader />;
  return (
    <>
      <Button backBtn={backBtn} />
      <div className="flex flex-col md:flex-row gap-10  dark:text-light-grey-50">
        <img
          src={country.flags.png}
          alt={country.name}
          className="w-full md:w-3/6"
        />
        <div className="flex flex-col justify-start gap-y-6">
          <h2 className="mb-5 text-2xl font-bold">{country.name}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            <li className="text-fz-2 my-2">
              Native Name:
              <span className="text-fz-4"> {country.nativeName} </span>
            </li>
            <li className="text-fz-2 my-2">
              Population:
              <span className="text-fz-4">
                {country.population.toLocaleString()}
              </span>
            </li>
            <li className="text-fz-2 my-2">
              Region: <span className="text-fz-4">{country.region}</span>
            </li>
            <li className="text-fz-2 my-2">
              Sub Region:
              <span className="text-fz-4 my-2"> {country.subregion}</span>
            </li>
            <li className="text-fz-2 my-2">
              Capital:
              <span className="text-fz-4"> {country.capital}</span>
            </li>
            <li className="text-fz-2 my-2">
              Top Level Domain:
              <span className="text-fz-4"> {country.topLevelDomain[0]}</span>
            </li>
            <li className="text-fz-2 my-2">
              Currencies:
              <span className="text-fz-4">
                {country.currencies?.map((c) => c.name).join(", ")}
                {country.capital ?? "—"}
              </span>
            </li>
            <li className="text-fz-2 my-2">
              Languages:
              <span className="text-fz-4">
                {country.languages.map((lang) => lang.name).join(", ")}
              </span>
            </li>
          </ul>
          <div>
            <ul className="flex flex-row flex-wrap items-center">
              Border Countries :
              {country.borders?.map((b) => {
                const bordersCountry = countries.find(
                  (c) => c.alpha3Code === b,
                );
                console.log(bordersCountry);
                if (!bordersCountry) return null;
                return (
                  <li key={b} className="border border-gray-300 mr-2 ml-2 my-1">
                    <Link
                      absolute
                      to={`/country/${bordersCountry?.alpha3Code}`}
                    >
                      {bordersCountry.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default CountryCard;
