import React, { useState, useEffect } from "react";
import { Container, Typography, Grid, Paper } from "@mui/material";
import axios from "../api/axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const { data } = await axios.get("/admin/dashboard");
        setStats(data);
      } catch (err) {
        alert("Failed to load admin dashboard.");
      }
    }
    fetchStats();
  }, []);

  // Common styles for statistic cards
  const paperStyle = {
    p: 4,
    bgcolor: "rgba(255,255,255,0.85)",
    borderRadius: 4,
    boxShadow: "0 15px 40px rgba(250, 158, 131, 0.25)",
    backdropFilter: "blur(6px)",
    textAlign: "center",
  };

  const headingStyle = {
    fontWeight: "700",
    color: "#fa9e83",
    letterSpacing: "0.5px",
    fontFamily: "Montserrat, Arial, sans-serif",
    mb: 1,
  };

  const numberStyle = {
    fontWeight: "800",
    fontSize: "3.5rem",
    color: "#444",
  };

  return (
    <Container sx={{ mt: 6, mb: 6 }}>
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontWeight: "bold",
          color: "#fa9e83",
          fontFamily: "Montserrat, Arial, sans-serif",
          letterSpacing: "1px",
          textAlign: "center",
          mb: 6,
        }}
      >
        Admin Dashboard
      </Typography>

      <Grid container spacing={5} justifyContent="center">
        <Grid item xs={12} md={4}>
          <Paper sx={paperStyle}>
            <Typography variant="h5" sx={headingStyle}>
              Total Users
            </Typography>
            <Typography sx={numberStyle}>{stats.totalUsers}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={paperStyle}>
            <Typography variant="h5" sx={headingStyle}>
              Total Stores
            </Typography>
            <Typography sx={numberStyle}>{stats.totalStores}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={paperStyle}>
            <Typography variant="h5" sx={headingStyle}>
              Total Ratings
            </Typography>
            <Typography sx={numberStyle}>{stats.totalRatings}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
