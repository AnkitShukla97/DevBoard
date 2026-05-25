import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setTheme, toggleTheme } from "../features/theme/themeSlice";

export function useTheme() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [mode]);

  return {
    mode,
    isDark: mode === "dark",
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (m) => dispatch(setTheme(m)),
  };
}
