import { Box, TextField } from "@mui/material";
import type { ChangeEvent, FC } from "react";
import type { LogEntryData } from "../types";

type LogFormProps = {
  formData: LogEntryData;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
}

const LogForm: FC<LogFormProps> = ({ formData, onChange, onSubmit }) => {
  const { currentLocation, pickupLocation, dropoffLocation, hours } = formData;
  return (
    <Box
      component="form"
      id="log-form"
      sx={{
        '& .MuiTextField-root': { m: 1, width: '25ch' },
        display: "flex",
        flexDirection: "column",
        width: "100%"
      }}
      noValidate
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <TextField
        name="currentLocation"
        label="Current Location"
        value={currentLocation}
        onChange={onChange}
      />
      <TextField
        name="pickupLocation"
        label="Pickup Location"
        value={pickupLocation}
        onChange={onChange}
      />
      <TextField
        name="dropoffLocation"
        label="Dropoff Location"
        value={dropoffLocation}
        onChange={onChange}
      />
      <TextField
        name="hours"
        label="Hours"
        value={hours}
        onChange={onChange}
      />
    </Box>
  );
}


export default LogForm;
