import { useParams } from "react-router-dom";
import { useCountries } from "../context/useCountries";
import CountryCard from "../components/CountryCard";
import Loader from "../components/Loader";
function CountryDetails() {
  const { countries, isLoading } = useCountries();
  const { code } = useParams();
  const country = countries.find((c) => c.alpha3Code === code);

  if (isLoading) return <Loader />;
  return (
    <div className="bg-light-grey-50 dark:bg-dark-blue-950 shadow-lg dark:text-light-grey-50">
      <div className="container mt-9 h-[84vh]">
        <CountryCard country={country} />
      </div>
    </div>
  );
}

export default CountryDetails;
