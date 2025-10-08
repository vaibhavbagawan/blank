import React, { useState, useEffect } from "react";
import { styled, Container, Box } from "@mui/material";
import Header from "./header/Header";
import Sidebar from "./sidebar/Sidebar";
import { Outlet } from "react-router";
import Footer from "./footer/Footer";
import { useNavigate } from "react-router-dom";

const MainWrapper = styled("div")(() => ({
  display: "flex",
  // minHeight: '100vh',
  width: "100%",
}));

const PageWrapper = styled("div")(() => ({
  display: "flex",
  flexGrow: 1,
  flexDirection: "column",
  zIndex: 1,
  paddingBottom: "30px",
  backgroundColor: "transparent",
}));

const FullLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Assume you're storing token or user data in localStorage
  const isAuthenticated = !!localStorage.getItem("access"); // or use context / Redux

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("auth/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Avoid rendering anything if not authenticated
  if (!isAuthenticated) return null;

  return (
    <MainWrapper className="mainwrapper">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        isMobileSidebarOpen={isMobileSidebarOpen}
        onSidebarClose={() => setMobileSidebarOpen(false)}
      />
      <PageWrapper className="page-wrapper">
        <Header
          toggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
          toggleMobileSidebar={() => setMobileSidebarOpen(true)}
        />
        <Container
          sx={{
            paddingTop: "20px",
            maxWidth: "1200px",
          }}
        >
          <Box sx={{ minHeight: "calc(100vh - 255px)" }}>
            <Outlet />
          </Box>
        </Container>
        <Footer />
      </PageWrapper>
    </MainWrapper>
  );
};

export default FullLayout;
