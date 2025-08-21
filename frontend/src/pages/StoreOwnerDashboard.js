import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
  Box,
} from "@mui/material";

export default function StoreOwnerDashboard() {
  const [storeData, setStoreData] = useState({
    Ratings: [],
    averageRating: null,
    name: "",
  });

  useEffect(() => {
    async function fetchStoreData() {
      try {
        const { data } = await axios.get("/owner/my-store");
        setStoreData(data);
      } catch {
        alert("Failed to load store data.");
      }
    }
    fetchStoreData();
  }, []);

  return (
    <Container sx={{ mt: 6, mb: 6 }}>
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontWeight: "700",
          color: "#fa9e83",
          fontFamily: "Montserrat, Arial, sans-serif",
          letterSpacing: "0.7px",
          textAlign: "center",
          mb: 5,
        }}
      >
        My Store Dashboard
      </Typography>

      <Paper
        sx={{
          p: 4,
          bgcolor: "rgba(255,255,255,0.85)",
          borderRadius: 4,
          boxShadow: "0 15px 40px rgba(250, 158, 131, 0.25)",
          backdropFilter: "blur(6px)",
        }}
        elevation={8}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: "700", mb: 1, color: "#fa9e83" }}
        >
          Store: {storeData.name || "N/A"}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "600",
            mb: 3,
            color: "#555",
            fontStyle: "italic",
          }}
        >
          Average Rating: {storeData.averageRating ?? "N/A"}
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: "700", mb: 2 }}>
          User Ratings:
        </Typography>

        <List sx={{ maxHeight: 300, overflowY: "auto" }}>
          {storeData.Ratings.length === 0 && (
            <Typography color="#999" textAlign="center">
              No ratings yet.
            </Typography>
          )}

          {storeData.Ratings.map((rating) => (
            <ListItem
              key={rating.id}
              sx={{
                borderBottom: "1px solid #eee",
                px: 0,
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Typography sx={{ fontWeight: "600", fontSize: "1.1rem" }}>
                Rating: {rating.rating}
              </Typography>
              <Typography color="#666" fontSize="0.875rem">
                By: {rating.User.name} ({rating.User.email})
              </Typography>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
