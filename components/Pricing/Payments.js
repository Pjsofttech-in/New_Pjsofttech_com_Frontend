import React from "react";
import { Box, Typography, Grid, Avatar } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import SpeedIcon from "@mui/icons-material/Speed";
import CreditCardIcon from "@mui/icons-material/CreditCard";

const features = [
  {
    icon: <LockIcon fontSize="large" />,
    bgColor: "#D6ECFF",
    title: "Secure Payments",
    description: "Your information is protected by strong data encryption technology.",
  },
  {
    icon: <SpeedIcon fontSize="large" />,
    bgColor: "#FFF3CF",
    title: "Blazing Fast",
    description: "Turbo-charged performance to simplify your institutional workflows.",
  },
  {
    icon: <CreditCardIcon fontSize="large" />,
    bgColor: "#D8F3DC",
    title: "Accepted Payments",
    description: "",
  },
  {
    icon: <CreditCardIcon fontSize="large" />,
    bgColor: "#D8F3DC",
    title: "Cloud Infrastructure",
    description: "High-availability hosting for uninterrupted campus and business operations.",
  },
];

const Payments = () => {
  return (
    <Box sx={{ maxWidth: "1000px", mx: "auto", p: 2, marginTop: "80px", marginBottom: "80px"}}>
      <Grid container spacing={4} alignItems="center">
        {features.map((feature, index) => (
          <Grid item xs={12} sm={3} key={index} display="flex" alignItems="center">
            <Avatar
              sx={{
                bgcolor: feature.bgColor,
                width: 50,
                height: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {feature.icon}
            </Avatar>
            <Box sx={{ ml: 2 }}>
              <Typography fontWeight="bold" fontFamily="Poppins, sans-serif">{feature.title}</Typography>
              {feature.description && (
                <Typography variant="body2" color="textSecondary" fontFamily="Poppins, sans-serif">
                  {feature.description}
                </Typography>
              )}
              {index === 2 && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                  <svg width="46" height="28" viewBox="0 0 46 28" role="img" aria-label="Visa">
                    <rect width="46" height="28" rx="4" fill="#1A1F71" />
                    <text x="23" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif">VISA</text>
                  </svg>
                  <svg width="46" height="28" viewBox="0 0 46 28" role="img" aria-label="Mastercard">
                    <rect width="46" height="28" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
                    <circle cx="18" cy="14" r="8" fill="#EB001B" />
                    <circle cx="28" cy="14" r="8" fill="#F79E1B" fillOpacity="0.88" />
                  </svg>
                </Box>
              )}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Payments;
