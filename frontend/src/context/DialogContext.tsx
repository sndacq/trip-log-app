import { createContext, useContext, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import axios from "axios";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import LogForm from "../components/LogForm";
import type { LogEntryData } from "../types";

const apiUrl = import.meta.env.VITE_API_URL;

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
  const [formData, setFormData] = useState<LogEntryData>({
    currentLocation: "",
    pickupLocation: "",
    dropoffLocation: "",
    hours: 0,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    console.log(formData);
    axios.post(`${apiUrl}generate-trip/`, formData)
      .then((res) => {
        console.log(res.data);
        hideDialog();
        setFormData({
          currentLocation: "",
          pickupLocation: "",
          dropoffLocation: "",
          hours: 0,
        });
      })
      .catch((err) => console.log(err));
  };

  const showDialog = () => setDialogIsOpen(true);
  const hideDialog = () => setDialogIsOpen(false);

  return (
    <DialogContext.Provider value={{ showDialog, hideDialog }}>
      {children}
      <Dialog
        open={dialogIsOpen}
        onClose={hideDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ color: "black" }}>
          Create Log Entry
        </DialogTitle>

        <DialogContent>
          <LogForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={hideDialog}>
            Close
          </Button>
          <Button type="submit" form="log-form">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </DialogContext.Provider>
  );
};