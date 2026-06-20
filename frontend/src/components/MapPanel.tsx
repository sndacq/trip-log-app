import type { FC } from "react";
import Map from "react-map-gl/mapbox";
import { Box } from "@mui/material";

const MapPanel: FC = () => {
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const mapStyle = import.meta.env.VITE_MAPBOX_STYLE;

  return (
    <Box
      component="section"
      sx={{
        border: '1px dashed grey',
        width: "100%",
        height: "65dvh",
        padding: "0",
        boxSizing: "border-box",
        "& [mapboxgl-children]": {
          height: "unset !important",
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        },
      }}>
      <Map
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          longitude: -122.4,
          latitude: 37.8,
          zoom: 10,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle={mapStyle}
        attributionControl={false}
      />
    </Box>
  );
};


export default MapPanel;
