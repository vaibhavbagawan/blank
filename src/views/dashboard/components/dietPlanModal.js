import { Box, Button, Checkbox, FormControlLabel, Modal, Typography } from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import { apiRequest } from "../../utilities/api";
import { HTTP_STATUS } from "../../utilities/httpStatus";

const predefinedDietOptions = [
  "High Protein",
  "Low Carb",
  "Vegan",
  "Keto",
  "Intermittent Fasting",
  "Mediterranean Diet",
  "Balanced Diet",
];

const DietPlanModal = ({ open, onClose, dietPlans, selectedClientUsername, role }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [showDietInput, setShowDietInput] = useState(false);

  const handleCheckboxChange = (option) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const submitDietPlan = async () => {
    if (selectedOptions.length === 0) return;

    const payload = {
      client_username: selectedClientUsername,
      plan_details: selectedOptions.join(", "),
    };

    try {
      const response = await apiRequest("trainer/assign-diet/", "POST", payload);
      if (
        response.status === HTTP_STATUS.OK ||
        response.status === HTTP_STATUS.CREATED
      ) {
        toast.success(response.data.message || "Diet Plan Assigned");
        setSelectedOptions([]);
        setShowDietInput(false);
        onClose();
      } else {
        toast.error("Failed to assign diet plan");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          width: 500,
          maxHeight: "80vh",
          p: 4,
          bgcolor: "white",
          mx: "auto",
          mt: 10,
          borderRadius: 2,
          overflowY: "auto",
        }}
      >
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Diet Plans for {selectedClientUsername}
        </Typography>

        {dietPlans.length === 0 ? (
          <Typography>No diet plan assigned yet.</Typography>
        ) : (
          <Box sx={{ mt: 2, mb: 2 }}>
            {dietPlans
              .sort(
                (a, b) =>
                  new Date(a.created_at).getTime() -
                  new Date(b.created_at).getTime()
              )
              .map((plan) => (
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
            {showDietInput ? (
              <Box>
                {predefinedDietOptions.map((option) => (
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
                  <Button variant="contained" onClick={submitDietPlan}>
                    Submit
                  </Button>
                </Box>
              </Box>
            ) : (
              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => setShowDietInput(true)}
              >
                Assign New Diet Plan
              </Button>
            )}
          </>
        )}
      </Box>
    </Modal>
  );
};

export default DietPlanModal;
