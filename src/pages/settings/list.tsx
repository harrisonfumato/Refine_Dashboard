// pages/settings/list.tsx
import React, { useState } from "react";
import { useList, useUpdate } from "@refinedev/core";
import { List } from "@refinedev/mui";
import { Alert, Box, Button, Stack, Switch, TextField, Typography, Divider } from "@mui/material";

type Setting = { id: number; key: string; group: string; label: string; description?: string;
  value: string; type: string; min?: number; max?: number; updatedAtUtc: string; updatedBy?: string };

const GROUP_TITLES: Record<string, string> = {
  billing: "Billing and payments", uploads: "Uploads and limits", features: "Feature switches",
  limits: "Rate limits", ai: "AI caps",
};

export const SettingsList = () => {
  const { data, isLoading } = useList<Setting>({ resource: "settings", pagination: { mode: "off" } });
  const { mutate, isLoading: saving } = useUpdate();
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  if (isLoading) return <Typography>Loading…</Typography>;

  const groups = (data?.data ?? []).reduce<Record<string, Setting[]>>((acc, s) => {
    (acc[s.group] ||= []).push(s); return acc;
  }, {});

  const save = (s: Setting, value: string) =>
    mutate({ resource: "settings", id: s.id, values: { value } },
      { onSuccess: () => setDrafts((d) => { const n = { ...d }; delete n[s.id]; return n; }) });

  return (
    <List title="Platform settings">
      <Alert severity="warning" sx={{ mb: 3 }}>
        Changes apply to new activity only and take effect within about a minute. Every change is recorded in the audit log.
      </Alert>
      {Object.entries(groups).map(([group, items]) => (
        <Box key={group} sx={{ mb: 4 }}>
          <Typography variant="h6">{GROUP_TITLES[group] ?? group}</Typography>
          <Divider sx={{ my: 1 }} />
          <Stack spacing={2}>
            {items.map((s) => {
              const draft = drafts[s.id] ?? s.value;
              const dirty = draft !== s.value;
              return (
                <Stack key={s.id} direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }}
                  justifyContent="space-between" sx={{ p: 2, border: "1px solid", borderColor: "divider", borderRadius: 1 }}>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography fontWeight={600}>{s.label}</Typography>
                    {s.description && <Typography variant="body2" color="text.secondary">{s.description}</Typography>}
                    <Typography variant="caption" color="text.secondary">
                      Updated {new Date(s.updatedAtUtc).toLocaleString()}{s.updatedBy ? ` by ${s.updatedBy}` : ""}
                    </Typography>
                  </Box>
                  {s.type === "bool" ? (
                    <Switch checked={s.value === "true"} disabled={saving}
                      onChange={(e) => save(s, e.target.checked ? "true" : "false")} />
                  ) : (
                    <Stack direction="row" spacing={1} alignItems="center">
                      <TextField size="small" value={draft}
                        type={s.type === "percent" || s.type === "number" ? "number" : "text"}
                        inputProps={{ min: s.min, max: s.max, step: "any" }}
                        onChange={(e) => setDrafts((d) => ({ ...d, [s.id]: e.target.value }))} />
                      <Button variant="contained" disabled={!dirty || saving} onClick={() => save(s, draft)}>Save</Button>
                    </Stack>
                  )}
                </Stack>
              );
            })}
          </Stack>
        </Box>
      ))}
    </List>
  );
};