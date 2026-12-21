import { useContext } from "react";
import { CountriesContext } from "./CountryContext";
function useCountries() {
  const context = useContext(CountriesContext);
  if (context === undefined) throw new Error("Countries Not Found");
  return context;
}
export { useCountries };
