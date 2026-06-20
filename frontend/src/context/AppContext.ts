import { createContext } from "react";

import type { AppContextValues } from "./types";

const AppContext = createContext<AppContextValues | undefined>(undefined);

export default AppContext;