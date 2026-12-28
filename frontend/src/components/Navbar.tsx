import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useLocation } from "wouter";

export const Navbar = () => {
  const [, navigate] = useLocation();
  return (
    <AppBar>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Shopping App
          <Button
            sx={{ color: "white", marginLeft: "5px" }}
            onClick={() => navigate("/")}
          >
            logout
          </Button>
        </Typography>
        <Box>
          <Button
            variant={location.pathname === "/home" ? "contained" : "text"}
            sx={{ color: "white" }}
            onClick={() => navigate("/home")}
          >
            Home
          </Button>
          <Button
            variant={location.pathname === "/units" ? "contained" : "text"}
            sx={{ color: "white" }}
            onClick={() => navigate("/units")}
          >
            Units
          </Button>
          <Button
            variant={location.pathname === "/rents" ? "contained" : "text"}
            sx={{ color: "white" }}
            onClick={() => navigate("/rents")}
          >
            Rents
          </Button>
          <Button
            variant={location.pathname === "/cars" ? "contained" : "text"}
            sx={{ color: "white" }}
            onClick={() => navigate("/cars")}
          >
            Cars
          </Button>
          <Button
            variant={location.pathname === "/userinfo" ? "contained" : "text"}
            sx={{ color: "white" }}
            onClick={() => navigate("/userinfo")}
          >
            User Info
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
