import React, { useState } from "react";
import axios from "../api/axios";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";

export default function AddStoreOwner() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddOwner = async () => {
    setLoading(true);
    try {
      await axios.post("/admin/users", {
        name,
        email,
        address,
        password,
        role: "OWNER",
      });
      alert("Store Owner added!");
      setName("");
      setEmail("");
      setAddress("");
      setPassword("");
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
          Add Store Owner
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

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 3 }}
          InputLabelProps={{ shrink: true }}
        />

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
            onClick={handleAddOwner}
            disabled={loading}
          >
            {loading ? "Adding…" : "Add Owner"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
