"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const isDark = stored === "dark" || (!stored && prefersDark);
    setDark(isDark);

    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);

    document.documentElement.classList.toggle("dark", newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="
        px-4 py-2 rounded-md font-medium
        bg-[rgb(var(--card))]
        text-[rgb(var(--text))]
        border border-[rgb(var(--border))]
        shadow-md
        hover:opacity-80
        transition-all
      "
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
