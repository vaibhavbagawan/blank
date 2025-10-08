import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Menu,
  Button,
  IconButton,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";

import { IconDashboard, IconMail, IconUser } from "@tabler/icons-react";
import { apiRequest } from "../../../views/utilities/api.js";
import ProfileImg from "src/assets/images/profile/user-1.jpg";

const Profile = () => {
  const [anchorEl2, setAnchorEl2] = useState(null);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await apiRequest("me/", "GET");
      setUserData(response.data);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refresh");

    try {
      await apiRequest("logout/", "POST", { refresh: refreshToken }, false);
    } catch (error) {
      console.error("Logout failed:", error);
    }

    // Clear all cookies (only clears those set via JS, not HttpOnly)
    document.cookie.split(";").forEach((cookie) => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    });

    // Clear localStorage
    localStorage.clear();

    // Redirect to login
    navigate("/auth/login", { replace: true });
  };

  const handleClick2 = (event) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  return (
    <Box display="flex" alignItems="center">
      <Divider orientation="vertical" variant="middle" flexItem />
      <IconButton
        size="large"
        color="inherit"
        aria-controls="msgs-menu"
        aria-haspopup="true"
        sx={{
          ...(typeof anchorEl2 === "object" && {
            color: "primary.main",
          }),
        }}
        onClick={handleClick2}
      >
        <Avatar
          src={userData?.profileImage || ProfileImg}
          alt={userData?.name || "User"}
          sx={{ width: 35, height: 35 }}
        />
      </IconButton>

      <Menu
        id="msgs-menu"
        anchorEl={anchorEl2}
        keepMounted
        open={Boolean(anchorEl2)}
        onClose={handleClose2}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        sx={{
          "& .MuiMenu-paper": {
            width: "200px",
          },
        }}
      >
        {userData && (
          <MenuItem onClick={handleClose2}>
            <Link to="/form-layouts" state={{ userData }}>
              <Box display="flex" alignItems="center">
                <ListItemIcon>
                  <IconUser width={20} />
                </ListItemIcon>
                <ListItemText>
                  <Typography variant="subtitle1" color="textPrimary">
                    My Profile
                  </Typography>
                </ListItemText>
              </Box>
            </Link>
          </MenuItem>
        )}
        <MenuItem>
          <Link to="/dashboard">
            <Box display="flex" alignItems="center">
              <ListItemIcon>
                <IconDashboard width={20} />
              </ListItemIcon>
              <ListItemText>
                <Typography variant="subtitle1" color="textPrimary">
                  My Dashboard
                </Typography>
              </ListItemText>
            </Box>
          </Link>
        </MenuItem>
        <Box mt={1} py={1} px={2}>
          <Button
            variant="outlined"
            color="primary"
            fullWidth
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Menu>
    </Box>
  );
};

export default Profile;
