// pages/audit/list.tsx
import React from "react";
import { List, useDataGrid } from "@refinedev/mui";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

export const AuditList = () => {
  const { dataGridProps } = useDataGrid({ resource: "audit", pagination: { pageSize: 50 } });
  const columns: GridColDef[] = [
    { field: "createdAtUtc", headerName: "When", width: 190, valueFormatter: ({ value }) => new Date(value).toLocaleString() },
    { field: "actor", headerName: "Who", width: 200 },
    { field: "action", headerName: "Action", width: 110 },
    { field: "entity", headerName: "Entity", width: 120 },
    { field: "entityId", headerName: "ID", width: 160 },
    { field: "oldValue", headerName: "Before", flex: 1, minWidth: 200 },
    { field: "newValue", headerName: "After", flex: 1, minWidth: 200 },
  ];
  return <List title="Audit log"><DataGrid {...dataGridProps} columns={columns} autoHeight /></List>;
};