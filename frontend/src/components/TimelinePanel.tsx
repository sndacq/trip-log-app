import type { FC } from "react";
import { Box } from "@mui/material";

type TimelinePanelProps = {

}

const TimelinePanel: FC<TimelinePanelProps> = ({ }) => {
  return (
    <Box
      component="section"
      sx={{
        border: '1px dashed grey',
        width: "100%",
        height: "200px",
        padding: "0 48px",
        boxSizing: "border-box"
      }}>
      timeline panel
    </Box>
  );
}


export default TimelinePanel;
