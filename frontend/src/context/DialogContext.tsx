import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";

type DialogContextType = {
  showDialog: () => void;
  hideDialog: () => void;
};

type DialogProviderProps = {
  children: ReactNode;
};

const defaultContextValue: DialogContextType = {
  showDialog: () => { },
  hideDialog: () => { },
};


const DialogContext = createContext<DialogContextType>(defaultContextValue);

export const useDialog = () => useContext(DialogContext);

export const DialogProvider = ({ children }: DialogProviderProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  const showDialog = () => setDialogIsOpen(true);
  const hideDialog = () => setDialogIsOpen(false);

  return (
    <DialogContext.Provider value={{ showDialog, hideDialog }}>
      {children}
      <Dialog
        open={dialogIsOpen}
        onClose={hideDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Create Log Entry
        </DialogTitle>

        <DialogContent>
          {"dialog.content"}
        </DialogContent>

        <DialogActions>
          <Button onClick={hideDialog}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </DialogContext.Provider>
  );
};