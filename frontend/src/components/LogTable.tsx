import type { FC } from "react";
import {
  Box,
  Paper,
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Fab
} from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import type { Column, LogEntryData } from "../types";
import { useDialog } from "../context/DialogContext";

type LogTableProps = {

}

const LogTable: FC<LogTableProps> = ({ }) => {
  const { showDialog } = useDialog();
  const columns: Column[] = [
    { id: 'currentLocation', label: 'Current Location', minWidth: 170 },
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
      component="section"
      sx={{
        border: '1px dashed grey',
        width: "100%",
        boxSizing: "border-box"
      }}>
      <Paper sx={{ width: '100%' }}>
        <TableContainer sx={{ maxHeight: 500, minHeight: 300 }}>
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
                      const value = row[column.id];
                      return (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          sx={{
                            height: 25,
                            padding: 0,
                          }}
                        >
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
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
                      padding: 0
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
}


export default LogTable;
