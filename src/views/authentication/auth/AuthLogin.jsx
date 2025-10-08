import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Button,
  Stack,
  Checkbox,
  CircularProgress,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../../utilities/api.js";
import CustomTextField from "../../../components/forms/theme-elements/CustomTextField";
import { toast } from "react-toastify";
import { HTTP_STATUS } from "../../utilities/httpStatus.js";

const AuthLogin = ({ title, subtitle, subtext }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const loginUser = async () => {
    try {
      setIsLoading(true);
      const response = await apiRequest(
        "login/",
        "POST",
        { username, password },
        false
      );

      const { status, data } = response;

      if (status === HTTP_STATUS.OK || status === HTTP_STATUS.CREATED) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        localStorage.setItem("access_expires_at", data.access_expires_at);
        localStorage.setItem("refresh_expires_at", data.refresh_expires_at);
        localStorage.setItem("role", data.role);
        localStorage.setItem("username", data.username);
        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(
          data?.message || data?.error || "Login failed. Please try again."
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An error occurred. Please try again!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {title && (
        <Typography fontWeight="700" variant="h2" mb={1}>
          {title}
        </Typography>
      )}

      {subtext}

      <Stack>
        <Box>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="username"
            mb="5px"
          >
            Username
          </Typography>
          <CustomTextField
            id="username"
            variant="outlined"
            fullWidth
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
          />
        </Box>
        <Box mt="25px">
          <Typography
            variant="subtitle1"
            fontWeight={600}
            component="label"
            htmlFor="password"
            mb="5px"
          >
            Password
          </Typography>
          <CustomTextField
            id="password"
            type="password"
            variant="outlined"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </Box>
        <Stack
          justifyContent="space-between"
          direction="row"
          alignItems="center"
          my={2}
        >
          <FormGroup>
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label="Remember this Device"
            />
          </FormGroup>
          <Typography
            component={Link}
            to="/"
            fontWeight="500"
            sx={{
              textDecoration: "none",
              color: "primary.main",
            }}
          >
            Forgot Password?
          </Typography>
        </Stack>
      </Stack>
      <Box>
        <Button
          color="primary"
          variant="contained"
          size="large"
          fullWidth
          type="submit"
          onClick={loginUser}
          disabled={isLoading}
          startIcon={
            isLoading ? <CircularProgress size={20} color="inherit" /> : null
          }
        >
          {isLoading ? "Signing In..." : "Sign In"}
        </Button>
      </Box>
      {subtitle}
    </>
  );
};

export default AuthLogin;
