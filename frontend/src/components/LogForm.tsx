import type { ChangeEvent, FC } from "react";
import type { SearchBoxRetrieveResponse } from "@mapbox/search-js-core/";
import { SearchBox } from "@mapbox/search-js-react";
import { Box, TextField, Typography } from "@mui/material";

import type { LogEntryData } from "../types";

type LogFormProps = {
  formData: LogEntryData;
  onLocationChange: (result: SearchBoxRetrieveResponse, field: string) => void;
  onChange: (value: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
}

const LogForm: FC<LogFormProps> = ({ formData, onLocationChange, onChange, onSubmit }) => {
  const { pickupLocation, dropoffLocation, hours } = formData;
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

  return (
    <Box
      component="form"
      id="log-form"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        gap: 2,
      }}
      noValidate
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Typography variant="h6" gutterBottom>
        Pickup Location
      </Typography>
      <SearchBox
        value={pickupLocation.value}
        accessToken={MAPBOX_TOKEN}
        onRetrieve={(result) => onLocationChange(result, "pickupLocation")}
      />
      <Typography variant="h6" gutterBottom>
        Dropoff Location
      </Typography>
      <SearchBox
        value={dropoffLocation.value}
        accessToken={MAPBOX_TOKEN}
        onRetrieve={(result) => onLocationChange(result, "dropoffLocation")}
      />
      <TextField
        name="hours"
        label="Hours"
        value={hours}
        onChange={onChange}
      />
    </Box>
  );
};


export default LogForm;
