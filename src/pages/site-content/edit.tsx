import { useEffect, useState } from "react";
import { useOne, useUpdate } from "@refinedev/core";
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";

type Feature = { title: string; text: string };
type Plan = { name: string; text: string; cta: string };
type Home = {
  brandName: string; heroTitle: string; heroSubtitle: string;
  primaryCta: string; secondaryCta: string; features: Feature[]; plans: Plan[];
};

export const SiteContentEdit = () => {
  const { data, isLoading } = useOne<Home>({ resource: "site-content", id: "home" });
  const { mutate, isLoading: saving } = useUpdate();
  const [form, setForm] = useState<Home | null>(null);

  useEffect(() => { if (data?.data) setForm(data.data); }, [data]);
  if (isLoading || !form) return <Typography>Loading...</Typography>;

  const set = <K extends keyof Home>(k: K, v: Home[K]) => setForm({ ...form, [k]: v });
  const setFeature = (i: number, k: keyof Feature, v: string) =>
    set("features", form.features.map((f, x) => (x === i ? { ...f, [k]: v } : f)));
  const setPlan = (i: number, k: keyof Plan, v: string) =>
    set("plans", form.plans.map((p, x) => (x === i ? { ...p, [k]: v } : p)));

  const save = () =>
    mutate({
      resource: "site-content",
      id: "home",
      values: form,
      successNotification: () => ({ message: "Home page updated", type: "success" }),
      errorNotification: () => ({ message: "Could not save. Check the field lengths.", type: "error" }),
    });

  return (
    <Box maxWidth={720}>
      <Typography variant="h5" mb={2}>Home page content</Typography>
      <Stack spacing={2}>
        <TextField label="Brand name" value={form.brandName} onChange={(e) => set("brandName", e.target.value)} inputProps={{ maxLength: 40 }} />
        <TextField label="Hero title" value={form.heroTitle} onChange={(e) => set("heroTitle", e.target.value)} inputProps={{ maxLength: 120 }} />
        <TextField label="Hero subtitle" multiline minRows={2} value={form.heroSubtitle} onChange={(e) => set("heroSubtitle", e.target.value)} inputProps={{ maxLength: 300 }} />
        <TextField label="Primary button" value={form.primaryCta} onChange={(e) => set("primaryCta", e.target.value)} inputProps={{ maxLength: 30 }} />
        <TextField label="Secondary button" value={form.secondaryCta} onChange={(e) => set("secondaryCta", e.target.value)} inputProps={{ maxLength: 30 }} />

        <Typography variant="h6">Feature cards</Typography>
        {form.features.map((f, i) => (
          <Card key={i}><CardContent><Stack spacing={1.5}>
            <TextField label={`Card ${i + 1} title`} value={f.title} onChange={(e) => setFeature(i, "title", e.target.value)} inputProps={{ maxLength: 60 }} />
            <TextField label={`Card ${i + 1} text`} value={f.text} onChange={(e) => setFeature(i, "text", e.target.value)} inputProps={{ maxLength: 200 }} />
          </Stack></CardContent></Card>
        ))}

        <Typography variant="h6">Plan cards</Typography>
        {form.plans.map((p, i) => (
          <Card key={i}><CardContent><Stack spacing={1.5}>
            <TextField label="Plan name" value={p.name} onChange={(e) => setPlan(i, "name", e.target.value)} inputProps={{ maxLength: 40 }} />
            <TextField label="Description" value={p.text} onChange={(e) => setPlan(i, "text", e.target.value)} inputProps={{ maxLength: 200 }} />
            <TextField label="Button text" value={p.cta} onChange={(e) => setPlan(i, "cta", e.target.value)} inputProps={{ maxLength: 30 }} />
          </Stack></CardContent></Card>
        ))}

        <Button variant="contained" onClick={save} disabled={saving}>Save changes</Button>
      </Stack>
    </Box>
  );
};