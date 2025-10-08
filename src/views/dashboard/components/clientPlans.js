import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
} from "@mui/material";
import { apiRequest } from "../../utilities/api";
import { toast } from "react-toastify";
import { HTTP_STATUS } from "../../utilities/httpStatus";

const dummyData = {
  client_username: "client1213",
  client_name: "John Doe",
  goals: "Lose weight",
  diet_plans: [
    {
      id: 12,
      plan_details: "High-protein meal plan",
      created_at: "2025-06-12T09:00:00Z",
    },
  ],
  workout_plans: [
    {
      id: 17,
      plan_details: "Push day: bench press, overhead press",
      created_at: "2025-06-12T10:00:00Z",
    },
  ],
  sessions: [
    {
      id: 9,
      session_date: "2025-06-18T10:30:00Z",
      notes: "Strength training focus",
      attended: false,
    },
  ],
};

export default function ClientPlans() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await apiRequest("client/assigned-plans/", "GET");
      const { status, data } = res;

      if (status === HTTP_STATUS.OK || status === HTTP_STATUS.NO_CONTENT) {
        if (data?.length) {
          setData(data[0]);
          toast.success("Client plans loaded successfully!");
        } else {
          toast.info("No assigned plans yet, showing demo.");
          setData(dummyData); // use dummy data
        }
      } else {
        toast.error(
          data?.error || data?.message || "Failed to load client plans"
        );
        setData(dummyData); 
      }
    } catch (error) {
      console.error("Failed to fetch plans:", error);
      toast.error("Something went wrong while fetching plans! Showing demo.");
      setData(dummyData); // fallback to dummy data
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data) {
    return (
      <Typography color="error" mt={4}>
        No plans found.
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Welcome, {data.client_name}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Goal: {data.goals}
      </Typography>

      {/* Diet Plans */}
      <Typography variant="h6" mt={3} mb={1}>
        Diet Plans
      </Typography>
      <Grid container spacing={2}>
        {data.diet_plans.map((plan) => (
          <Grid item xs={12} md={6} key={plan.id}>
            <Card>
              <CardContent>
                <Typography variant="body1">{plan.plan_details}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Created on: {new Date(plan.created_at).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Workout Plans */}
      <Typography variant="h6" mt={4} mb={1}>
        Workout Plans
      </Typography>
      <Grid container spacing={2}>
        {data.workout_plans.map((plan) => (
          <Grid item xs={12} md={6} key={plan.id}>
            <Card>
              <CardContent>
                <Typography variant="body1">{plan.plan_details}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Created on: {new Date(plan.created_at).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Sessions */}
      <Typography variant="h6" mt={4} mb={1}>
        Upcoming Sessions
      </Typography>
      <Grid container spacing={2}>
        {data.sessions.map((session) => (
          <Grid item xs={12} md={6} key={session.id}>
            <Card>
              <CardContent>
                <Typography variant="body1">
                  Date: {new Date(session.session_date).toLocaleString()}
                </Typography>
                <Typography variant="body2">{session.notes}</Typography>
                <Typography
                  variant="caption"
                  color={session.attended ? "success.main" : "warning.main"}
                >
                  Status: {session.attended ? "Attended" : "Not Attended"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
