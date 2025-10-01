import { Button, Input, Card } from "@mui/material";
import { Typography } from "@mui/material";

const App = () => {
  return (
    <div className="App">
      <h1>This is a Sample React Page for Material UI</h1>
      <Input placeholder="Enter your name" />

      <Card>
        <Typography variant="h1">Hello World</Typography>
        <Typography variant="h2">Hello World</Typography>
        <Typography variant="h3">Hello World</Typography>
        <Typography variant="h4">Hello World</Typography>
        <Typography variant="h5">Hello World</Typography>
        <Typography variant="h6">Hello World</Typography>
        <Typography variant="subtitle1">Hello World</Typography>
        <Typography variant="subtitle2">Hello World</Typography>
        <Typography variant="body1">Hello World</Typography>
        <Typography variant="body2">Hello World</Typography>
        <Typography variant="caption">Hello World</Typography>
        <Typography variant="overline">Hello World</Typography>
        <Typography variant="inherit">Hello World</Typography>
        <Typography variant="text">Hello World</Typography>
        <Typography variant="link">Hello World</Typography>
        <Typography variant="button">Hello World</Typography>
      </Card>

      <Button variant="contained">Click me</Button>
    </div>
  );
};

export default App;
