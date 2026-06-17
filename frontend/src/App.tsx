import './App.css'

import type { FC } from 'react'
import NavBar from './components/NavBar'
import MapPanel from './components/MapPanel'
import TimelinePanel from './components/TimelinePanel'
import LogTable from './components/LogTable'

import { Box } from '@mui/material'
import { DialogProvider } from './context/DialogContext'

const App: FC = () => {

  return (
    <DialogProvider>
      <Box sx={{ width: "100%" }}>
        <NavBar />
        <MapPanel />
        <TimelinePanel />
        <LogTable />
      </Box>
    </DialogProvider>
  );
};

export default App;
