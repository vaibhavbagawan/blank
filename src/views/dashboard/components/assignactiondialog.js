import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { toast } from "react-toastify";
import { apiRequest } from "../../utilities/api";
import { HTTP_STATUS } from "../../utilities/httpStatus";

const predefinedSessionNotes = [
  "Leg Day",
  "Cardio",
  "Upper Body",
  "Full Body",
  "Stretching",
  "Yoga",
  "Strength Training",
];

const AssignActionDialog = ({
  open,
  onClose,
  selectedClientUsername,
  sessionPlans = [],
  role,
  refreshSessions,
}) => {
  const [sessionDate, setSessionDate] = useState("");
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSessionInput, setShowSessionInput] = useState(false);

  const handleCheckboxChange = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note)
        ? prev.filter((item) => item !== note)
        : [...prev, note]
    );
  };

  const handleSubmitSession = async () => {
    if (!sessionDate || selectedNotes.length === 0) {
      toast.warning("Please select a date and at least one session note.");
      return;
    }

    const payload = {
      client_username: selectedClientUsername,
      session_date: new Date(sessionDate).toISOString(),
      notes: selectedNotes.join(", "),
    };

    setLoading(true);
    try {
      const response = await apiRequest("trainer/assign-session/", "POST", payload);
      const { status, data } = response;

      if (status === HTTP_STATUS.OK || status === HTTP_STATUS.CREATED) {
        toast.success(data.message || "Session assigned successfully");

        // Reset state
        setSessionDate("");
        setSelectedNotes([]);
        setShowSessionInput(false);
        if (refreshSessions) {
          refreshSessions(selectedClientUsername);
        }
        onClose();
      } else {
        toast.error(data?.data || "Failed to assign session");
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
          Sessions for {selectedClientUsername}
        </Typography>

        {sessionPlans.length === 0 ? (
          <Typography>No session assigned yet.</Typography>
        ) : (
          <Box sx={{ mt: 2, mb: 2 }}>
            {sessionPlans.map((session) => (
              <Box
                key={session.id}
                sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: session.attended ? "success.main" : "warning.main",
                    mt: "6px",
                    mr: 2,
                  }}
                />
                <Box>
                  <Typography fontWeight={600}>
                    {new Date(session.session_date).toLocaleString()}
                  </Typography>
                  <Typography>{session.notes}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Attended: {session.attended ? "Yes" : "No"}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {role === "trainer" && (
          <>
            {showSessionInput ? (
              <Box>
                <TextField
                  label="Session Date & Time"
                  type="datetime-local"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />

                {predefinedSessionNotes.map((note) => (
                  <FormControlLabel
                    key={note}
                    control={
                      <Checkbox
                        checked={selectedNotes.includes(note)}
                        onChange={() => handleCheckboxChange(note)}
                      />
                    }
                    label={note}
                  />
                ))}

                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <Button
                    variant="contained"
                    onClick={handleSubmitSession}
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
                onClick={() => setShowSessionInput(true)}
              >
                Assign New Session
              </Button>
            )}
          </>
        )}
      </Box>
    </Modal>
  );
};

export default AssignActionDialog;
