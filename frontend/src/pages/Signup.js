import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Fade,
} from "@mui/material";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setLoading(true);
    try {
      await axios.post("/auth/signup", { name, email, address, password });
      alert("Signup successful! Please login.");
      navigate("/");
    } catch (err) {
      alert("Signup failed: " + (err.response?.data?.msg || err.message));
    }
    setLoading(false);
  };

  return (
    <>
      <Fade in timeout={600}>
        <Container
          maxWidth="xs"
          sx={{
            mt: { xs: 6, sm: 10 },
            mb: 6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Paper
            elevation={8}
            sx={{
              p: 4,
              width: "100%",
              bgcolor: "rgba(255, 255, 255, 0.9)",
              borderRadius: 3,
              boxShadow: "0 15px 40px rgba(250, 158, 131, 0.3)",
              backdropFilter: "blur(4px)",
            }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{
                fontWeight: "700",
                color: "#fa9e83",
                fontFamily: "Montserrat, Arial, sans-serif",
                mb: 3,
                letterSpacing: "0.5px",
              }}
            >
              Sign Up
            </Typography>

            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <TextField
              label="Email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <TextField
              label="Address"
              fullWidth
              margin="normal"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 3 }}
            />

            <Button
              variant="contained"
              fullWidth
              sx={{
                py: 1.8,
                fontWeight: "700",
                fontSize: "1.1rem",
                borderRadius: 2,
                textTransform: "none",
                bgcolor: "#fa9e83",
                boxShadow: "0 12px 28px rgba(250, 158, 131, 0.4)",
                "&:hover": {
                  bgcolor: "#ff8c66",
                  boxShadow: "0 16px 36px rgba(255, 140, 102, 0.5)",
                },
              }}
              onClick={handleSignup}
              disabled={loading}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </Button>
          </Paper>

          <Box sx={{ mt: 6, textAlign: "center", color: "#aaa", fontSize: "0.875rem" }}>
            Made by <strong>Sameer Pandey</strong>
          </Box>
        </Container>
      </Fade>
    </>
  );
}
