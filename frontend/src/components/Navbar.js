import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
    window.location.reload(); // ensure UI resets
  };

  return (
    <AppBar
      position="static"
      sx={{
        bgcolor: "rgba(250, 158, 131, 0.85)", // warm accent color with transparency
        backdropFilter: "blur(8px)", // glassmorphism blur effect
        boxShadow: "0 8px 24px rgba(250, 158, 131, 0.4)",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            cursor: "pointer",
            fontWeight: "bold",
            color: "#fff",
            letterSpacing: "0.8px",
            fontFamily: "Montserrat, Arial, sans-serif",
          }}
          onClick={() => navigate("/stores")}
        >
          Store Ratings App
        </Typography>
        {role === "ADMIN" && (
          <>
            <Button
              color="inherit"
              sx={{
                fontWeight: "600",
                color: "#fff",
                textTransform: "none",
                mr: 2,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
              }}
              onClick={() => navigate("/admin/dashboard")}
            >
              Admin Dashboard
            </Button>
            <Button
              color="inherit"
              sx={{
                fontWeight: "600",
                color: "#fff",
                textTransform: "none",
                mr: 2,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
              }}
              onClick={() => navigate("/admin/add-owner")}
            >
              Add Store Owner
            </Button>
            <Button
              color="inherit"
              sx={{
                fontWeight: "600",
                color: "#fff",
                textTransform: "none",
                mr: 2,
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
              }}
              onClick={() => navigate("/admin/add-store")}
            >
              Add Store
            </Button>
          </>
        )}
        {role === "OWNER" && (
          <Button
            color="inherit"
            sx={{
              fontWeight: "600",
              color: "#fff",
              textTransform: "none",
              mr: 2,
              "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
            }}
            onClick={() => navigate("/owner/dashboard")}
          >
            Owner Dashboard
          </Button>
        )}
        <Button
          color="inherit"
          sx={{
            fontWeight: "600",
            color: "#fff",
            textTransform: "none",
            mr: 2,
            "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
          }}
          onClick={() => navigate("/stores")}
        >
          Store List
        </Button>
        <Button
          color="inherit"
          sx={{
            fontWeight: "600",
            color: "#fff",
            textTransform: "none",
            "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
          }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
