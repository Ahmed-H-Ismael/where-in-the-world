import { createContext } from "react";
import { useData } from "../hooks/useData";
import { useTheme } from "../hooks/useTheme";
const CountriesContext = createContext();
function CountriesProvider({ children }) {
  const { countries, isLoading, error } = useData();
  const { theme, toggleDarkMode } = useTheme();
  return (
    <CountriesContext.Provider
      value={{
        countries,
        isLoading,
        error,
        theme,
        toggleDarkMode,
      }}
    >
      {children}
    </CountriesContext.Provider>
  );
}

export { CountriesProvider, CountriesContext };
