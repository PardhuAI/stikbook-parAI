"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { THEME_STORAGE_KEY, type ThemePref } from "@/lib/theme";

const DAY_START_HOUR = 6;
const NIGHT_START_HOUR = 18;

function getTimeBasedTheme(): "light" | "dark" {
  const hour = new Date().getHours();
  return hour >= DAY_START_HOUR && hour < NIGHT_START_HOUR ? "light" : "dark";
}

function readStoredPref(): ThemePref {
  if (typeof window === "undefined") return "auto";
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (value === "light" || value === "dark" || value === "auto") {
      return value;
    }
  } catch {
    /* ignore storage access errors */
  }
  return "auto";
}

export function useTimeBasedTheme() {
  const { setTheme, theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const pref = readStoredPref();

    if (pref !== "auto") return;

    const applyTimeBased = () => {
      const target = getTimeBasedTheme();
      const current = theme === "system" ? systemTheme : theme;
      if (current !== target) {
        setTheme(target);
      }
    };

    applyTimeBased();

    const interval = window.setInterval(applyTimeBased, 60_000);

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY) {
        const newPref = readStoredPref();
        if (newPref !== "auto") {
          setTheme(newPref);
        } else {
          applyTimeBased();
        }
      }
    };

    window.addEventListener("storage", onStorage);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("storage", onStorage);
    };
  }, [mounted, setTheme, theme, systemTheme]);
}
