import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
  Paper,
  Box,
} from "@mui/material";

export default function AddStore() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get("/admin/users?role=OWNER").then((res) => setOwners(res.data));
  }, []);

  const handleAddStore = async () => {
    setLoading(true);
    try {
      await axios.post("/admin/stores", { name, email, address, ownerId });
      alert("Store added!");
      setName("");
      setEmail("");
      setAddress("");
      setOwnerId("");
    } catch (err) {
      alert("Failed: " + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: { xs: 6, md: 10 }, mb: 6 }}>
      <Paper
        elevation={8}
        sx={{
          p: 5,
          bgcolor: "rgba(255,255,255,0.85)",
          borderRadius: 4,
          boxShadow: "0 15px 40px rgba(250, 158, 131, 0.2)",
          backdropFilter: "blur(6px)",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: "700",
            color: "#fa9e83",
            fontFamily: "Montserrat, Arial, sans-serif",
            textAlign: "center",
            mb: 4,
            letterSpacing: "0.5px",
          }}
        >
          Add Store
        </Typography>

        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          label="Address"
          fullWidth
          margin="normal"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
        />

        <FormControl fullWidth margin="normal" sx={{ mb: 3 }}>
          <InputLabel sx={{ fontWeight: '600' }}>Owner</InputLabel>
          <Select
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            label="Owner"
            sx={{ fontWeight: "600" }}
          >
            {owners.map((o) => (
              <MenuItem key={o.id} value={o.id}>
                {o.name} ({o.email})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box textAlign="center">
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#fa9e83",
              color: "#fff",
              fontWeight: "700",
              letterSpacing: "0.7px",
              px: 6,
              py: 1.8,
              borderRadius: 3,
              boxShadow: "0 12px 28px rgba(250, 158, 131, 0.4)",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#ff8c66",
                boxShadow: "0 16px 36px rgba(255, 140, 102, 0.5)",
              },
            }}
            onClick={handleAddStore}
            disabled={loading}
          >
            {loading ? "Adding…" : "Add Store"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
