import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
} from "@mui/material";

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({}); // storeId -> rating value

  useEffect(() => {
    async function fetchStores() {
      try {
        const { data } = await axios.get("/user/stores");
        setStores(data);
      } catch {
        alert("Failed to load stores.");
      }
    }
    fetchStores();
  }, []);

  const handleRate = async (storeId) => {
    try {
      const ratingValue = Number(ratings[storeId]);
      if (ratingValue < 1 || ratingValue > 5 || !ratingValue) {
        alert("Rating must be a number between 1 and 5");
        return;
      }
      await axios.post(`/user/stores/${storeId}/rate`, { rating: ratingValue });
      alert("Rating submitted");
      setRatings({ ...ratings, [storeId]: "" }); // clear input after submit
    } catch {
      alert("Failed to submit rating");
    }
  };

  return (
    <Container sx={{ mt: 6, mb: 6 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontWeight: "700",
          color: "#fa9e83",
          fontFamily: "Montserrat, Arial, sans-serif",
          letterSpacing: "0.5px",
          mb: 4,
          textAlign: "center",
        }}
      >
        Store List
      </Typography>

      <Grid container spacing={4}>
        {stores.map((store) => (
          <Grid item xs={12} sm={6} md={4} key={store.id}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(6px)",
                boxShadow: "0 12px 36px rgba(250, 158, 131, 0.2)",
                display: "flex",
                flexDirection: "column",
              }}
              elevation={6}
            >
              <Typography variant="h6" sx={{ fontWeight: "600", mb: 1 }}>
                {store.name}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2, fontStyle: "italic" }}
              >
                Address: {store.address}
                <br />
                Average Rating: {store.averageRating ?? "N/A"}
              </Typography>
              <Box sx={{ mt: "auto", display: "flex", alignItems: "center" }}>
                <TextField
                  label="Your Rating (1-5)"
                  type="number"
                  inputProps={{ min: 1, max: 5 }}
                  value={ratings[store.id] || ""}
                  onChange={(e) =>
                    setRatings({ ...ratings, [store.id]: e.target.value })
                  }
                  sx={{ width: 130, mr: 2 }}
                  size="small"
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleRate(store.id)}
                  sx={{
                    textTransform: "none",
                    px: 3,
                    py: 1,
                    fontWeight: "600",
                    backgroundColor: "#fa9e83",
                    "&:hover": {
                      backgroundColor: "#ff8c66",
                    },
                  }}
                >
                  Submit
                </Button>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
