import type { FC } from 'react';
import { Box } from '@mui/material';

import LogTable from './components/LogTable';
import MapPanel from './components/MapPanel';
import TimelinePanel from './components/TimelinePanel';
import AppProvider from './context/AppProvider';
import DialogProvider from './context/DialogProvider';

import './App.css';
import 'mapbox-gl/dist/mapbox-gl.css';

const App: FC = () => {
  return (
    <AppProvider>
      <DialogProvider>
        <Box sx={{ width: "100%" }}>
          <Box sx={{ display: 'flex', height: "100dvh" }}>
            <div style={{ width: "65%" }}>
              <MapPanel />
              <TimelinePanel />
            </div>
            <div style={{ width: "35%", height: "100%" }}>
              <LogTable />
            </div>
          </Box>
        </Box>
      </DialogProvider>
    </AppProvider>
  );
};

export default App;
