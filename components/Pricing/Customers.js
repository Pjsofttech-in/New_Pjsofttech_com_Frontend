import React from "react";
import { Box, Typography, Card, CardContent, Avatar, Grid } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

const testimonials = [
  {
    quote: "Smooth billing and inventory tracking!",
    description:
      "Using PJSoftTech simplified our daily catalog updates, billing reconciliation, and reporting across branches.",
    name: "Yashoda Book Shop",
    title: "Publisher & Distributor",
    color: "#269DD7",
  },
  {
    quote: "Fast onboarding for our retail desk.",
    description:
      "Switching our book store billing and receipts to PJSoftTech saved hours every week from day one.",
    name: "Mauli Book Shop",
    title: "Retail Book Store",
    color: "#00BFA6",
  },
  {
    quote: "Reliable ERP support whenever needed.",
    description:
      "Our team manages admissions, stock entries, and GST reports seamlessly with responsive support from the Pune team.",
    name: "Book Tail Shop",
    title: "Academic Bookseller",
    color: "#6C63FF",
  },
  {
    quote: "Built for Indian institutions and SMEs.",
    description:
      "Clean dashboards and easy staff permissions helped us organize invoicing and student records in one place.",
    name: "Book Vartaman Shop",
    title: "Institutional Partner",
    color: "#F7B32B",
  },
];

const Customers = () => {
  return (
    <Box sx={{ backgroundColor: "#FFFAF0", textAlign: "center", py: 6, px: 2 }}>
      <FormatQuoteIcon sx={{ fontSize: 60, color: "black" }} />
      <Typography variant="h5" fontWeight="bold" fontFamily="Poppins, sans-serif" sx={{ mt: 1 }}>
        Hear from our satisfied Clients
      </Typography>
      <Typography variant="body1" color="textSecondary" fontFamily="Poppins, sans-serif" sx={{ mt: 1, mb: 4 }}>
        Trusted by schools, institutes, and businesses across India.
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {testimonials.map((testimonial, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3, textAlign: "center", height: "100%" }}>
              <CardContent>
                <Typography variant="body1" fontFamily="Poppins, sans-serif" sx={{ mb: 2, fontWeight: 600 }}>
                  &ldquo;{testimonial.quote}&rdquo;
                </Typography>
                <Avatar
                  sx={{
                    width: 72,
                    height: 72,
                    mx: "auto",
                    mb: 2,
                    bgcolor: testimonial.color,
                    fontSize: "1.6rem",
                    fontWeight: 700,
                  }}
                >
                  {testimonial.name[0]}
                </Avatar>
                <Typography variant="h6" fontWeight="bold">{testimonial.name}</Typography>
                <Typography variant="body2" fontFamily="Poppins, sans-serif" color="textSecondary" mt={2}>
                  {testimonial.description}
                </Typography>
                <Typography variant="body2" mt={2} color="textSecondary">{testimonial.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Customers;
