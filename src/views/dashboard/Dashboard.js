import React from "react";
import { Grid, Box } from "@mui/material";
import PageContainer from "src/components/container/PageContainer";

// components
import ClientInformation from "./components/clientInformation";
import TrainersInformation from "./components/trainersInformation";
import ClientPlans from "./components/clientPlans"; // <-- new import
import DietPlanModal from "./components/dietPlanModal";
import AssignActionDialog from "./components/assignactiondialog";
// import CreateClientDialog from "./components/createclientdialog";

const Dashboard = () => {
  const role = localStorage.getItem("role");

  const showClientInfo = role === "admin" || role === "trainer";
  const showTrainerInfo = role === "admin";
  const showClientPlans = role === "client"; // <-- new role check

  return (
    <PageContainer title="Dashboard" description="this is Dashboard">
      <Box>
        <Grid container spacing={3}>
          {/* Client Information */}
          {showClientInfo && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <ClientInformation />
            </Grid>
          )}

          {/* Trainer Information */}
          {showTrainerInfo && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <TrainersInformation />
            </Grid>
          )}

          {/* Client Plans */}
          {showClientPlans && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <ClientPlans />
            </Grid>
          )}
          {/* Diet Plan Modal - only for trainers */}
          {role === "trainer" && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <DietPlanModal />
            </Grid>
          )}
          {/* Create Client Dialog - only for admin
          {role === "admin" && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <CreateClientDialog />
            </Grid>
          )} */}
          {/* Assign Action Dialog - only for trainers */}  
          {role === "trainer" && (
            <Grid item size={{ xs: 12, lg: 12 }}>
              <AssignActionDialog />
            </Grid>
          )}
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Dashboard;