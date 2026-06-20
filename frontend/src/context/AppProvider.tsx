import { useCallback, useMemo, useState } from "react";
import axios from "axios";

import type { Route } from "../types";

import AppContext from "./AppContext";
import type { AppProviderProps } from "./types";

const AppProvider = ({ children }: AppProviderProps) => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [routes, setRoutes] = useState<Route[]>([]);

  const fetchRoutes = useCallback(() => {
    axios.get(`${apiUrl}routes/`)
      .then((res) => {
        setRoutes(res.data.routes);
      });
  }, [apiUrl]);

  const value = useMemo(() => ({ routes, fetchRoutes }), [routes, fetchRoutes]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
