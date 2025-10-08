import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../utilities/api";

const FbDefaultForm = ({ userData }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: userData?.first_name || "",
    last_name: userData?.last_name || "",
    username: userData?.username || "",
    email: userData?.email || "",
    profile_image: null,
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      profile_image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formPayload = new FormData();
    formPayload.append("first_name", formData.first_name);
    formPayload.append("last_name", formData.last_name);
    formPayload.append("username", formData.username);
    formPayload.append("email", formData.email);

    try {
      const response = await apiRequest("me/update/", "PUT", formPayload);
      console.log('response',response)
      if (response?.success || response?.status === 200) {
        navigate("/dashboard"); 
        alert("Data updated successfully");
      } else {
        console.error("Update failed:", response);
        alert("Failed to update user data.");
      }
    } catch (error) {
      console.error("Error during update:", error);
      alert("Something went wrong.");
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <TextField
          id="first_name"
          label="First Name"
          variant="outlined"
          value={formData.first_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="last_name"
          label="Last Name"
          variant="outlined"
          value={formData.last_name}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="username"
          label="Username"
          variant="outlined"
          value={formData.username}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          variant="outlined"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />

        {/* <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginBottom: "16px", display: "block" }}
        /> */}

        <Button type="submit" color="primary" variant="contained">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default FbDefaultForm;
