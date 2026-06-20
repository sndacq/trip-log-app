import { createContext } from "react";

import type { DialogContextValues } from "./types";

const DialogContext = createContext<DialogContextValues>({} as DialogContextValues);

export default DialogContext;