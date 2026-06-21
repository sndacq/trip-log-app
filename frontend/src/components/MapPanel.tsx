import type { FC } from "react";
import Map, { Layer, Marker, Source } from "react-map-gl/mapbox";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box } from "@mui/material";

import useAppContext from "../hooks/useAppContext";

const MapPanel: FC = () => {
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const mapStyle = import.meta.env.VITE_MAPBOX_STYLE;

  const { routes } = useAppContext();

  const firstCoordinate =
    routes?.[0]?.geometry?.coordinates?.[0];

  const initialLongitude =
    firstCoordinate?.[0] ?? 121.03;

  const initialLatitude =
    firstCoordinate?.[1] ?? 14.57;

  return (
    <Box
      component="section"
      sx={{
        border: "1px dashed grey",
        width: "100%",
        height: "65dvh",
        overflow: "hidden",
      }}
    >
      <Map
        reuseMaps
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          longitude: initialLongitude,
          latitude: initialLatitude,
          zoom: 11,
        }}
        style={{
          width: "100%",
          height: "100%",
        }}
        mapStyle={mapStyle}
        attributionControl={false}
      >
        {routes.map((route) => (
          <Source
            key={route.id}
            id={`route-source-${route.id}`}
            type="geojson"
            data={{
              type: "Feature",
              properties: {},
              geometry: route.geometry,
            }}
          >
            <Layer
              id={`route-layer-${route.id}`}
              type="line"
              paint={{
                "line-color": "#1976d2",
                "line-width": 4,
                "line-opacity": 0.8,
              }}
            />
          </Source>
        ))}

        {routes.flatMap((route) =>
          route.stops.map((stop) => (
            <Marker
              key={stop.id}
              longitude={stop.longitude}
              latitude={stop.latitude}
            >
              <LocationOnIcon
                sx={{
                  color: "red",
                  fontSize: 40,
                }}
              />
            </Marker>
          ))
        )}
      </Map>
    </Box>
  );
};

export default MapPanel;
