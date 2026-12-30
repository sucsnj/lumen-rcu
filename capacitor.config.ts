import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.lumen.rcu",
  appName: "Lúmen",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
};

export default config;
