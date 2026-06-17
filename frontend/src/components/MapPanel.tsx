import { Box } from "@mui/material";
import type { FC } from "react";


type MapPanelProps = {

}

const MapPanel: FC<MapPanelProps> = ({ }) => {
  return (
    <Box
      component="section"
      sx={{
        border: '1px dashed grey',
        width: "100%",
        height: "400px",
        padding: "0 48px",
        boxSizing: "border-box"
      }}>
      Map goes here
    </Box>
  );
}


export default MapPanel;
