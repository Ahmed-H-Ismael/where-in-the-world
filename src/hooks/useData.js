import { useEffect, useState } from "react";
export function useData() {
  // hooks/useData.js
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(function () {
    async function getCountries() {
      try {
        const res = await fetch("/data/data.json");
        if (!res.ok) throw new Error("Failed to load countries");
        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    getCountries();
  }, []);
  return { countries, isLoading, error };
}
