import { useState } from "react";
import axios from "axios";
import type { ChangeEvent, ReactNode } from "react";
import type { SearchBoxRetrieveResponse } from "@mapbox/search-js-core/";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from "@mui/material";

import LogForm from "../components/LogForm";
import useAppContext from "../hooks/useAppContext";
import type { Coordinate, LocationData, LogEntryData } from "../types";

import DialogContext from "./DialogContext";

const apiUrl = import.meta.env.VITE_API_URL;

type DialogProviderProps = {
  children: ReactNode;
};

const DialogProvider = ({ children }: DialogProviderProps) => {
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
  const [dialogIsOpen, setDialogIsOpen] = useState(false);
  const [formData, setFormData] = useState<LogEntryData>({
    pickupLocation: {} as LocationData,
    dropoffLocation: {} as LocationData,
    hours: 0,
  });

  const { fetchRoutes } = useAppContext();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLocationChange = (result: SearchBoxRetrieveResponse, field: string) => {
    const data = result.features[0].properties;
    const { name, full_address, coordinates } = data;
    const locationName = `${name}, ${full_address}`;
    setFormData((prev) => ({
      ...prev,
      [field]: {
        value: locationName,
        name,
        coordinates,
      },
    }));
  };

  const getRoute = async (pickup: Coordinate, dropoff: Coordinate) => {
    const formatted = `${pickup.longitude},${pickup.latitude};${dropoff.longitude},${dropoff.latitude}`;

    const response = await axios.get(
      `https://api.mapbox.com/directions/v5/mapbox/driving/${formatted}`,
      {
        params: {
          access_token: MAPBOX_TOKEN,
          geometries: "geojson",
          alternatives: false,
        },
      }
    )
      .then(res => {
        if (res.data.code === "Ok" && res.data.routes[0]) {
          return res.data.routes[0];
        }
      });

    return response;
  };

  const handleSubmit = async () => {
    const { pickupLocation, dropoffLocation } = formData;
    const routeData = await getRoute(pickupLocation.coordinates, dropoffLocation.coordinates);

    axios.post(`${apiUrl}routes/create/`, { ...formData, routeData })
      .then(() => {
        hideDialog();
        setFormData({
          pickupLocation: {} as LocationData,
          dropoffLocation: {} as LocationData,
          hours: 0,
        });
        fetchRoutes();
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
            onLocationChange={handleLocationChange}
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

export default DialogProvider;
