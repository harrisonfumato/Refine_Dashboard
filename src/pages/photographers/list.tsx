// pages/photographers/list.tsx
import React from "react";
import { useUpdate } from "@refinedev/core";
import { List, useDataGrid } from "@refinedev/mui";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Button, MenuItem, Select, Stack } from "@mui/material";

export const PhotographersList = () => {
  const { dataGridProps } = useDataGrid({ resource: "photographers", pagination: { pageSize: 20 } });
  const { mutate } = useUpdate();
  const patch = (id: string, values: object) => mutate({ resource: "photographers", id, values });

  const columns: GridColDef[] = [
    { field: "displayName", headerName: "Name", flex: 1, minWidth: 160 },
    { field: "pageSlug", headerName: "Slug", width: 160 },
    { field: "planCode", headerName: "Plan", width: 120, sortable: false,
      renderCell: ({ row }) => (
        <Select size="small" value={row.planCode ?? "free"} onChange={(e) => patch(row.id, { planCode: e.target.value })}>
          <MenuItem value="free">Free</MenuItem><MenuItem value="pro">Pro</MenuItem>
        </Select>) },
    { field: "planStatus", headerName: "Status", width: 140 },
    { field: "hasPayout", headerName: "Payout set", width: 110, type: "boolean" },
    { field: "actions", headerName: "Actions", width: 220, sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" color="warning" onClick={() => window.confirm("Suspend this account?") && patch(row.id, { suspended: true })}>Suspend</Button>
          <Button size="small" onClick={() => patch(row.id, { suspended: false })}>Reinstate</Button>
        </Stack>) },
  ];
  return <List title="Photographers"><DataGrid {...dataGridProps} columns={columns} autoHeight /></List>;
};