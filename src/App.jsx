import React from "react";
import { Button, Card, TextField, Typography, Box } from "@mui/material";

const App = () => {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card
        sx={{
          padding: 4,
          width: 400,
          boxShadow: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h5" align="center" gutterBottom>
          Login to Your Account
        </Typography>

        <TextField
          label="Email"
          variant="outlined"
          type="email"
          fullWidth
          required
        />
        <TextField
          label="Password"
          variant="outlined"
          type="password"
          fullWidth
          required
        />

        <Button variant="contained" color="primary" fullWidth>
          Login
        </Button>

        <Typography variant="body2" align="center" color="textSecondary">
          Forgot your password?
        </Typography>
      </Card>
    </Box>
  );
};

export default App;
