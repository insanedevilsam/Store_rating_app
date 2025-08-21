import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
  Fade,
} from "@mui/material";

// Animated circles around the login box
const backgroundStyle = {
  minHeight: "100vh",
  width: "100vw",
  position: "fixed",
  inset: 0,
  overflow: "hidden",
  background: "linear-gradient(120deg, #fa9e83 0%, #fff6b7 100%)",
  zIndex: -1,
};

const circleCommon = {
  position: "absolute",
  borderRadius: "50%",
  opacity: 0.2,
  animation: "move 20s infinite alternate",
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post("/auth/login", { email, password });
      if (data.role !== role) {
        alert(`Role mismatch: selected "${role}", logged in as "${data.role}"`);
        setLoading(false);
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      if (data.role === "ADMIN") navigate("/admin/dashboard");
      else if (data.role === "OWNER") navigate("/owner/dashboard");
      else navigate("/stores");
      window.location.reload();
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.msg || err.message));
      setLoading(false);
    }
  };

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", overflow: "hidden", bgcolor: "transparent" }}>
      {/* Animated Gradient Circles */}
      <Box style={backgroundStyle}>
        <Box
          sx={{
            ...circleCommon,
            left: "10vw",
            top: "20vh",
            width: "360px",
            height: "340px",
            background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
            filter: "blur(12px)",
            animationDelay: "0s",
          }}
        />
        <Box
          sx={{
            ...circleCommon,
            right: "8vw",
            top: "10vh",
            width: "220px",
            height: "220px",
            background: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
            filter: "blur(10px)",
            animationDelay: "2s",
          }}
        />
        <Box
          sx={{
            ...circleCommon,
            left: "20vw",
            bottom: "8vh",
            width: "170px",
            height: "170px",
            background: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
            filter: "blur(12px)",
            animationDelay: "6s",
          }}
        />
        <style>{`
          @keyframes move {
            0%   { transform: translateY(0); }
            100% { transform: translateY(30px) scale(1.05); }
          }
        `}</style>
      </Box>

      <Fade in timeout={600}>
        <Container
          maxWidth="xs"
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Paper
            elevation={8}
            sx={{
              padding: 4,
              width: "100%",
              bgcolor: "rgba(255, 255, 255, 0.85)",
              borderRadius: 5,
              boxShadow: "0 8px 36px 2px rgba(0,0,0,0.09)",
              backdropFilter: "blur(2px)",
            }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{
                fontWeight: "bold",
                color: "#fa9e83",
                mb: 3,
                letterSpacing: "0.5px",
                fontFamily: "Montserrat, Arial, sans-serif",
              }}
            >
              Welcome Back
            </Typography>

            <FormControl fullWidth margin="normal" sx={{ mb: 2 }}>
              <InputLabel id="role-label">User Role</InputLabel>
              <Select
                labelId="role-label"
                value={role}
                label="User Role"
                onChange={(e) => setRole(e.target.value)}
                sx={{
                  " .MuiSelect-select": { paddingY: 1.5, fontWeight: "medium" },
                }}
              >
                <MenuItem value="USER">User</MenuItem>
                <MenuItem value="OWNER">Store Owner</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Email"
              fullWidth
              margin="normal"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              variant="outlined"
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
                fontWeight: "bold",
                fontSize: "1.1rem",
                borderRadius: 3,
                bgcolor: "#fa9e83",
                color: "#fff",
                boxShadow: "0 10px 28px rgba(250, 158, 131, 0.23)",
                letterSpacing: "0.5px",
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#ff8f75",
                  boxShadow: "0 15px 30px rgba(250,158,131,0.35)",
                },
              }}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <Box sx={{ mt: 3, textAlign: "center" }}>
              <Typography variant="body2" color="#555">
                Don't have an account?{" "}
                <a
                  href="/signup"
                  style={{
                    color: "#fa9e83",
                    fontWeight: "700",
                    textDecoration: "none",
                  }}
                >
                  Sign Up
                </a>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Fade>
    </Box>
  );
}
