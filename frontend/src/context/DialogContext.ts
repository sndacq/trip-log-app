import { createContext } from "react";

import type { DialogContextType } from "../types";

const DialogContext = createContext<DialogContextType>({} as DialogContextType);

export default DialogContext;