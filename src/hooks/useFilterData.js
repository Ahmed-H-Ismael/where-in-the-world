import { useSearchParams } from "react-router-dom";

export function useFilterData() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") ?? "";
  const region = searchParams.get("region") ?? "";
  function updateParam(key, value) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev); // نحافظ على الباراميتر التاني
        if (value) next.set(key, value);
        else next.delete(key); // فاضي ← نشيله من الـ URL
        return next;
      },
      { replace: true }, // مايعملش history entry مع كل حرف
    );
  }

  return {
    query,
    region,
    setQuery: (value) => updateParam("query", value),
    setRegion: (value) => updateParam("region", value),
  };
}
