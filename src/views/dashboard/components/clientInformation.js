import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
} from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import EventIcon from "@mui/icons-material/Event";
import { apiRequest } from "../../utilities/api";
import DashboardCard from "../../../components/shared/DashboardCard";
import { useEffect, useState } from "react";
import CreateClientDialog from "./createclientdialog";
import AssignActionDialog from "./assignactiondialog";
import DietPlanModal from "./dietPlanModal";
import WorkoutPlanModal from "./workoutPlanModal";
import { HTTP_STATUS } from "../../utilities/httpStatus";
import { toast } from "react-toastify";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";

const ClientInformation = () => {
  const [userList, setUserList] = useState([]);
  const [trainers, setTrainers] = useState();
  const [openDropdownUser, setOpenDropdownUser] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedAction, setSelectedAction] = useState("");
  const [open, setOpen] = useState(false);
  const role = localStorage.getItem("role");
  const [dietModalOpen, setDietModalOpen] = useState(false);
  const [selectedClientUsername, setSelectedClientUsername] = useState("");
  const [dietPlans, setDietPlans] = useState([]);
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [workoutModalOpen, setWorkoutModalOpen] = useState(false);
  const [sessionPlans, setSessionPlans] = useState([]);
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "client",
    phone_number: "",
    date_of_birth: "",
    goals: "",
    assigned_trainer: "",
  });
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    fetchClients();
    fetchTrainers();
  }, []);

  const handleActionClick = async (username, action) => {
    setSelectedUserId(username);
    setSelectedClientUsername(username);
    setSelectedAction(action);
    await fetchClientPlans(username);
    setActionDialogOpen(true);
  };
  const handleTrainerSelect = async (trainerUsername) => {
    setAnchorEl(null);
    const payload = {
      client_username: selectedUserId,
      trainer_username: trainerUsername,
    };

    try {
      const response = await apiRequest(
        "admin/assign-trainer/",
        "POST",
        payload
      );
      if (response.status === 200) {
        toast.success("Trainer assigned successfully");
      } else {
        toast.error("Failed to assign trainer");
      }
    } catch (error) {
      toast.error("Something went wrong while assigning the trainer");
      console.error("Assign trainer error:", error);
    }
  };

  const handleTrainerClick = (event, username) => {
    setSelectedUserId(username);
    setOpenDropdownUser(username);
    setAnchorEl(event.currentTarget);
  };

  const fetchTrainers = async () => {
    try {
      const response = await apiRequest("trainers/", "GET");
      if (response) {
        setTrainers(response.data);
      } else {
        console.error("Unexpected API response format", response);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const fetchClients = async () => {
    try {
      const endpoint = role === "trainer" ? "trainer/clients/" : "clients/";
      const response = await apiRequest(endpoint, "GET");
      if (response?.data?.length) {
        setUserList(response.data);
      } else {
        const staticData = [
          {
            id: 1,
            user: {
              name: "John Doe",
              username: "john@example.com",
              phone: "123-456-7890",
              role: "client",
              first_name: "John",
            },
          },
        ];
        setUserList(staticData);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);

      const staticData = [
        {
          id: 1,
          user: {
            name: "John Doe",
            username: "john@example.com",
            phone: "123-456-7890",
            role: "client",
            first_name: "John",
          },
        },
      ];
      setUserList(staticData);
    }
  };

  // const fetchDietPlans = async (username) => {
  //   try {
  //     const response = await apiRequest(`admin/${username}`, "GET");
  //     if (response?.data?.diet_plans) {
  //       const sorted = [...response.data.diet_plans].sort(
  //         (a, b) =>
  //           new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  //       );
  //       console.log("respons12e", response);
  //       setDietPlans(sorted);
  //     } else {
  //       setDietPlans([]);
  //     }
  //   } catch (err) {
  //     console.error("Failed to fetch diet plans:", err);
  //     setDietPlans([]);
  //   }
  // };

  const handleWorkoutModal = async (username) => {
    setSelectedClientUsername(username);
    await fetchClientPlans(username);
    setWorkoutModalOpen(true);
  };

  const fetchClientPlans = async (username) => {
    try {
      const response = await apiRequest(`admin/${username}`, "GET");
      const data = response?.data || {};

      const sortByDate = (arr = []) =>
        [...arr].sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );

      setDietPlans(sortByDate(data.diet_plans || []));
      setWorkoutPlans(sortByDate(data.progress || []));
      setSessionPlans(sortByDate(data.sessions || []));
    } catch (err) {
      console.error("Failed to fetch client plans:", err);
      setDietPlans([]);
      setWorkoutPlans([]);
      setSessionPlans([]);
    }
  };

  const handleOpenDietModal = async (username) => {
    setSelectedClientUsername(username);
    await fetchClientPlans(username);
    setDietModalOpen(true);
  };

  const handleFormSubmit = async () => {
    const payload = {
      ...formData,
      assigned_trainer: Number(formData.assigned_trainer),
    };

    try {
      const response = await apiRequest("admin/create-user/", "POST", payload);
      const { status, data } = response;
      if (status === HTTP_STATUS.OK || status === HTTP_STATUS.CREATED) {
        toast.success(data.data || "Client created successfully");
        fetchTrainers();
        handleClose();
        setFormData({
          username: "",
          first_name: "",
          last_name: "",
          email: "",
          password: "",
          role: "client",
          phone_number: "",
          date_of_birth: "",
          goals: "",
          assigned_trainer: "",
        });
      } else {
        toast.error(data?.error || data?.message || "User creation failed");
        handleClose();
      }
    } catch (error) {
      console.error("Failed to create user:", error);
      toast.error("Something went wrong!");
      handleClose();
    }
  };

  const renderTooltipIcon = (title, onClick, icon, color = "primary") => (
    <Tooltip
      title={title}
      placement="top"
      arrow
      componentsProps={{
        tooltip: {
          sx: {
            bgcolor: "grey.900",
            color: "white",
            fontSize: 12,
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
          },
        },
        arrow: {
          sx: {
            color: "grey.900",
          },
        },
      }}
    >
      <IconButton onClick={onClick} sx={{ color }}>
        {icon}
      </IconButton>
    </Tooltip>
  );

  return (
    <DashboardCard
      title="Clients"
      action={
        <Button variant="contained" onClick={handleOpen}>
          Create Client
        </Button>
      }
    >
      <Box sx={{ overflow: "auto", width: { xs: "280px", sm: "auto" } }}>
        <Table
          aria-label="simple table"
          sx={{
            whiteSpace: "nowrap",
            mt: 2,
          }}
        >
          <TableHead>
            <TableRow>
              {["Id", "First Name", "User Name", "Role", "DOB", "Actions"].map(
                (heading, idx) => (
                  <TableCell
                    key={idx}
                    align={
                      heading === "DOB" || heading === "Actions"
                        ? "right"
                        : "left"
                    }
                  >
                    <Typography variant="subtitle2" fontWeight={600}>
                      {heading}
                    </Typography>
                  </TableCell>
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {userList.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <Typography
                    sx={{
                      fontSize: "15px",
                      fontWeight: "500",
                    }}
                  >
                    {user.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {user.user.first_name}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography
                    color="textSecondary"
                    variant="subtitle2"
                    fontWeight={400}
                  >
                    {user.user.username}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    color="textSecondary"
                    variant="subtitle2"
                    fontWeight={400}
                  >
                    {user.user.role}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="h6">
                    {user.user.date_of_birth}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Box display="flex" justifyContent="flex-end" gap={1}>
                    {renderTooltipIcon(
                      role === "trainer"
                        ? "Assign Workout"
                        : "View Workout History",
                      () => handleWorkoutModal(user.user.username),
                      <FitnessCenterIcon />,
                      "primary"
                    )}

                    {renderTooltipIcon(
                      role === "trainer"
                        ? "Assign Diet Plan"
                        : "View Diet History",
                      () => handleOpenDietModal(user.user.username),
                      <RestaurantIcon />,
                      "secondary"
                    )}
                    {renderTooltipIcon(
                      role === "trainer"
                        ? "Schedule Session"
                        : "View Session History",
                      () => handleActionClick(user.user.username),
                      <EventIcon />,
                      "green"
                    )}
                    {role === "admin" &&
                      renderTooltipIcon(
                        "Assign Trainer",
                        (event) =>
                          handleTrainerClick(event, user.user.username),
                        <SupervisorAccountIcon />,
                        "#f57c00"
                      )}
                  </Box>
                  <Menu
                    anchorEl={anchorEl}
                    open={
                      Boolean(anchorEl) &&
                      openDropdownUser === user.user.username
                    }
                    onClose={() => setAnchorEl(null)}
                    PaperProps={{
                      sx: {
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        boxShadow: 3,
                        mt: 1,
                        minWidth: 200,
                      },
                    }}
                  >
                    <Typography
                      sx={{ px: 2, pt: 1, fontWeight: 800, fontSize: "1rem" }}
                    >
                      Select a Trainer
                    </Typography>
                    {Array.isArray(trainers) && trainers.length > 0 ? (
                      trainers.map((trainer) => (
                        <MenuItem
                          key={trainer.user.username}
                          onClick={() =>
                            handleTrainerSelect(trainer.user.username)
                          }
                          sx={{
                            px: 2,
                            py: 1.2,
                            "&:hover": {
                              backgroundColor: "#f0f0f0",
                              fontWeight: 500,
                            },
                          }}
                        >
                          {trainer.user.first_name} {trainer.user.last_name}
                        </MenuItem>
                      ))
                    ) : (
                      <MenuItem disabled sx={{ px: 2, py: 1.2 }}>
                        No trainers available
                      </MenuItem>
                    )}
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
      <CreateClientDialog
        open={open}
        onClose={handleClose}
        onSubmit={handleFormSubmit}
        formData={formData}
        setFormData={setFormData}
      />
      <AssignActionDialog
        open={actionDialogOpen}
        onClose={() => setActionDialogOpen(false)}
        selectedAction={selectedAction}
        selectedClientUsername={selectedClientUsername}
        sessionPlans={sessionPlans}
        role={role}
      />
      <DietPlanModal
        open={dietModalOpen}
        onClose={() => setDietModalOpen(false)}
        dietPlans={dietPlans}
        selectedClientUsername={selectedClientUsername}
        role={role}
      />
      <WorkoutPlanModal
        open={workoutModalOpen}
        onClose={() => setWorkoutModalOpen(false)}
        workoutPlans={workoutPlans}
        selectedClientUsername={selectedClientUsername}
        role={role}
      />
    </DashboardCard>
  );
};

export default ClientInformation;
