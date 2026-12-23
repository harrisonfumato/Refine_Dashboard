import React from "react";
import { useCustomMutation, useInvalidate } from "@refinedev/core";
import { List, useDataGrid } from "@refinedev/mui";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Button, Stack } from "@mui/material";
import { API } from "../../config";

const fmt = (v?: string | null) => (v ? new Date(v).toLocaleString() : "-");

export const PurchasesList = () => {
  const { dataGridProps } = useDataGrid({ resource: "purchases", pagination: { pageSize: 20 } });
  const { mutate } = useCustomMutation();
  const invalidate = useInvalidate();

  const act = (id: string, action: string, days?: number) => {
    if (
      action === "refunded" &&
      !window.confirm("Mark as refunded and revoke access? This does not move money.")
    )
      return;

    mutate(
      { url: `${API}/api/admin/purchases/${id}`, method: "patch", values: { action, days } },
      { onSuccess: () => invalidate({ resource: "purchases", invalidates: ["list"] }) }
    );
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 290 },
    { field: "buyerEmail", headerName: "Buyer", flex: 1, minWidth: 180 },
    { field: "status", headerName: "Status", width: 110 },
    { field: "amount", headerName: "Amount", width: 100 },
    { field: "currency", headerName: "Cur", width: 70 },
    {
      field: "accessExpiresAtUtc",
      headerName: "Access until",
      width: 180,
      valueFormatter: (params) => fmt(params.value as string | null),
    },
    {
      field: "revokedAtUtc",
      headerName: "Revoked",
      width: 180,
      valueFormatter: (params) => fmt(params.value as string | null),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 360,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => act(row.id, "extend", 7)}>
            +7 days
          </Button>
          {row.revokedAtUtc ? (
            <Button size="small" onClick={() => act(row.id, "restore")}>
              Restore
            </Button>
          ) : (
            <Button size="small" color="warning" onClick={() => act(row.id, "revoke")}>
              Revoke
            </Button>
          )}
          <Button size="small" color="error" onClick={() => act(row.id, "refunded")}>
            Refunded
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <List title="Purchases">
      <DataGrid {...dataGridProps} columns={columns} autoHeight />
    </List>
  );
};