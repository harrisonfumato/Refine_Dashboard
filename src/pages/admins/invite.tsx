import { useState } from "react";
import axios from "axios";
import { Alert, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import { API } from "../../config";

export const InviteAdmin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setLink(null);
    try {
      const res = await axios.post(
        `${API}/api/admin/invites`,
        { email },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setLink(res.data.inviteLink);
      setEmail("");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Could not create the invite.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card sx={{ maxWidth: 520 }}>
      <CardContent>
        <form onSubmit={submit}>
          <Stack spacing={2}>
            <Typography variant="h6">Invite an admin</Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
            />
            <Button type="submit" variant="contained" disabled={busy}>
              {busy ? "Creating..." : "Create invite"}
            </Button>
            {link && (
              <Alert severity="success">
                Share this link securely. It expires in 48 hours.
                <br />
                <code style={{ wordBreak: "break-all" }}>{link}</code>
                <br />
                <Button size="small" onClick={() => navigator.clipboard.writeText(link)}>
                  Copy link
                </Button>
              </Alert>
            )}
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
};