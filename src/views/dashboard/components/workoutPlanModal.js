import {
  Modal,
  Box,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import { apiRequest } from "../../utilities/api";
import { HTTP_STATUS } from "../../utilities/httpStatus";

// Predefined workout plan options
const predefinedWorkoutOptions = [
  "Full Body Workout",
  "Cardio + Core",
  "Upper Body Strength",
  "Lower Body Focus",
  "Yoga & Flexibility",
  "HIIT",
  "Rest Day",
];

const WorkoutPlanModal = ({
  open,
  onClose,
  workoutPlans,
  selectedClientUsername,
  role,
  refreshWorkoutPlans,
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [showWorkoutInput, setShowWorkoutInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheckboxChange = (option) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleSubmitWorkoutPlan = async () => {
    if (selectedOptions.length === 0) {
      toast.warning("Please select at least one workout plan.");
      return;
    }

    const payload = {
      client_username: selectedClientUsername,
      plan_details: selectedOptions.join(", "),
    };

    setLoading(true);
    try {
      const response = await apiRequest(
        "trainer/assign-workout/",
        "POST",
        payload
      );
      const { status, data } = response;

      if (status === HTTP_STATUS.OK || status === HTTP_STATUS.CREATED) {
        toast.success(data.message || "Workout assigned successfully");

        // Reset state
        setSelectedOptions([]);
        setShowWorkoutInput(false);
        if (refreshWorkoutPlans) {
          refreshWorkoutPlans(selectedClientUsername);
        }
        onClose();
      } else {
        toast.error(data?.data || "Failed to assign workout");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          width: 500,
          maxHeight: "80vh",
          overflowY: "auto",
          p: 4,
          bgcolor: "white",
          mx: "auto",
          mt: 10,
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Workout Plans for {selectedClientUsername}
        </Typography>

        {workoutPlans.length === 0 ? (
          <Typography>No workout plan assigned yet.</Typography>
        ) : (
          <Box sx={{ mt: 2, mb: 2 }}>
            {workoutPlans.map((plan) => (
              <Box
                key={plan.id}
                sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    mt: "6px",
                    mr: 2,
                  }}
                />
                <Box>
                  <Typography fontWeight={600}>
                    {new Date(plan.created_at).toLocaleDateString()}
                  </Typography>
                  <Typography>{plan.plan_details}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {role === "trainer" && (
          <>
            {showWorkoutInput ? (
              <Box>
                {predefinedWorkoutOptions.map((option) => (
                  <FormControlLabel
                    key={option}
                    control={
                      <Checkbox
                        checked={selectedOptions.includes(option)}
                        onChange={() => handleCheckboxChange(option)}
                      />
                    }
                    label={option}
                  />
                ))}
                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <Button
                    variant="contained"
                    onClick={handleSubmitWorkoutPlan}
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </Button>
                </Box>
              </Box>
            ) : (
              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => setShowWorkoutInput(true)}
              >
                Assign New Workout Plan
              </Button>
            )}
          </>
        )}
      </Box>
    </Modal>
  );
};

export default WorkoutPlanModal;
