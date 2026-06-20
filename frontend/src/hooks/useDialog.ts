import { useContext } from "react";

import DialogContext from "../context/DialogContext";

const useDialog = () => useContext(DialogContext);

export default useDialog;
