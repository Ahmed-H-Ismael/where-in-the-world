import { useEffect, useState } from "react";

export function useTheme() {
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem("theme") ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  );
  //dark mode
  useEffect(
    function () {
      document.documentElement.classList.toggle("dark", theme === "dark");
      localStorage.setItem("theme", theme);
    },
    [theme],
  );
  function toggleDarkMode() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }
  return { theme, setTheme, toggleDarkMode };
}
