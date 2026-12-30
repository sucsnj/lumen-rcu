"use client";

import { useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import { StatusBar, Style } from "@capacitor/status-bar";
import { useTheme } from "@/components/theme/theme-provider";

export function StatusBarSync() {
  const { theme, mounted } = useTheme();

  useEffect(() => {
    if (!mounted || !Capacitor.isNativePlatform()) return;

    void (async () => {
      await StatusBar.setOverlaysWebView({ overlay: false });
      await StatusBar.setBackgroundColor({ color: theme === "dark" ? "#181617" : "#F1ECE6" });
      await StatusBar.setStyle({ style: theme === "dark" ? Style.Dark : Style.Light });
    })().catch(() => {});
  }, [theme, mounted]);

  return null;
}
