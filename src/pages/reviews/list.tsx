import React from "react";
import { useUpdate, useDelete } from "@refinedev/core";
import { List, useDataGrid } from "@refinedev/mui";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Button, Chip, Stack } from "@mui/material";

export const ReviewsList = () => {
  const { dataGridProps } = useDataGrid({
    resource: "reviews",
    pagination: { pageSize: 20 },
    filters: { initial: [{ field: "isApproved", operator: "eq", value: false }] },
  });
  const { mutate: update } = useUpdate();
  const { mutate: remove } = useDelete();

  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", flex: 1, minWidth: 120 },
    { field: "rating", headerName: "Stars", width: 80 },
    { field: "message", headerName: "Review", flex: 3, minWidth: 260 },
    {
      field: "isApproved",
      headerName: "Status",
      width: 120,
      sortable: false,
      renderCell: ({ value }) => (
        <Chip size="small" color={value ? "success" : "warning"} label={value ? "Approved" : "Pending"} />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 240,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="contained"
            onClick={() => update({ resource: "reviews", id: row.id, values: { isApproved: !row.isApproved } })}
          >
            {row.isApproved ? "Unapprove" : "Approve"}
          </Button>
          <Button
            size="small"
            color="error"
            onClick={() => window.confirm("Delete this review?") && remove({ resource: "reviews", id: row.id })}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <List title="Review moderation">
      <DataGrid {...dataGridProps} columns={columns} autoHeight rowsPerPageOptions={[20, 50]} />
    </List>
  );
};