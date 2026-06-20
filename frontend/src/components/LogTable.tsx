import type { FC } from "react";
import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Fab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import useDialog from "../hooks/useDialog";
import type { Column, LogEntryData } from "../types";

const LogTable: FC = () => {
  const { showDialog } = useDialog();
  const columns: Column[] = [
    { id: 'pickupLocation', label: 'Pickup Location', minWidth: 100 },
    { id: 'dropoffLocation', label: 'Drop Off Location', minWidth: 100 },
    { id: 'hours', label: 'Hours', minWidth: 100 },
  ];

  const rows: LogEntryData[] = [

  ];

  const handleAddEntry = () => {
    showDialog();
  };

  return (
    <Box
      sx={{
        border: "1px dashed grey",
        width: "100%",
        boxSizing: "border-box",
        height: "100%",
      }}>
      <Paper sx={{ width: "100%", height: "100%" }}>
        <TableContainer>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    sx={{
                      minWidth: column.minWidth,
                      top: 0,
                      backgroundColor: 'background.paper',
                      zIndex: 1,
                      height: 64,
                      padding: "0 6px",
                    }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.length > 0 ? (
                rows.map((row) => (
                  <TableRow hover key={row.id} sx={{ height: 64 }}>
                    {columns.map((column) => {
                      const data = row[column.id];
                      return (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          sx={{
                            height: 25,
                            padding: 0,
                          }}
                        >
                          {typeof data === 'number' ? data : data.value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    align="center"
                    sx={{
                      height: 200,
                      color: 'text.secondary',
                      padding: 0,
                      borderBottom: 0,
                    }}
                  >
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <Fab
            size="medium"
            color="secondary"
            aria-label="add"
            sx={{
              position: 'absolute',
              bottom: 16,
              right: 16,
            }}
            onClick={handleAddEntry}
          >
            <AddIcon />
          </Fab>
        </TableContainer>
      </Paper>
    </Box>
  );
};


export default LogTable;
