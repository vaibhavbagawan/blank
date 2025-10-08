// const BASE_URL =
//   typeof process !== "undefined" && process.env.REACT_APP_BASE_URL
//     ? process.env.REACT_APP_BASE_URL
//     : "https://ccf4-2409-40c4-e5-63ab-d298-8fdc-7eb1-851e.ngrok-free.app/api/";
// const getAccessToken = () => localStorage.getItem("access");
// const getRefreshToken = () => localStorage.getItem("refresh");

// const isAccessTokenExpired = () => {
//   const expiresAt = localStorage.getItem("access_expires_at");
//   if (!expiresAt) return true;
//   return new Date(expiresAt) <= new Date(); // expired or now
// };

// const refreshAccessToken = async () => {
//   const refresh = getRefreshToken();
//   if (!refresh) return false;

//   const response = await fetch(BASE_URL + "login/refresh/", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ refresh }),
//   });

//   if (!response.ok) {
//     console.warn("Refresh token expired or invalid.");
//     return false;
//   }

//   const data = await response.json();

//   // Update access token and expiry
//   localStorage.setItem("access", data.access);
//   localStorage.setItem("access_expires_at", data.access_expires_at);

//   return true;
// };

// export const apiRequest = async (
//   endpoint,
//   method = "GET",
//   body = null,
//   auth = true
// ) => {
//   if (auth && isAccessTokenExpired()) {
//     const refreshed = await refreshAccessToken();
//     if (!refreshed) {
//       // logout user or redirect to login
//       localStorage.clear();
//       window.location.href = "/login";
//       return;
//     }
//   }

//   const headers = {
//     "Content-Type": "application/json",
//   };

//   if (auth) {
//     const token = getAccessToken();
//     if (token) headers["Authorization"] = `Bearer ${token}`;
//   }

//   const options = { method, headers };
//   if (body) options.body = JSON.stringify(body);

//   const response = await fetch(BASE_URL + endpoint, options);
//   if (!response.ok) {
//     throw new Error(`API failed with status ${response.status}`);
//   }

//   return response.json();
// };

const BASE_URL =
  typeof process !== "undefined" && process.env.REACT_APP_BASE_URL
    ? process.env.REACT_APP_BASE_URL
    : "https://api.trainxar.com/api/";

const getAccessToken = () => localStorage.getItem("access");

// export const apiRequest = async (
//   endpoint,
//   method = "POST",
//   body = null,
//   auth = true
// ) => {
//   const headers = {
//     "Content-Type": "application/json",
//      "ngrok-skip-browser-warning": "true",
//   };

//   if (auth) {
//     const token = getAccessToken();
//     if (token) headers["Authorization"] = `Bearer ${token}`;
//   }

//   const options = { method, headers };
//   if (body) options.body = JSON.stringify(body);

//   try {
//     const response = await fetch(BASE_URL + endpoint, options);
//     if (!response.ok) {
//       throw new Error(`API failed with status ${response.status}`);
//     }
//     return await response.json();
//   } catch (error) {
//     console.error("API error:", error);
//     throw error;
//   }
// };

export const apiRequest = async (
  endpoint,
  method = "POST",
  body = null,
  auth = true
) => {
  const headers = {
    "ngrok-skip-browser-warning": "true",
  };

  const isFormData = body instanceof FormData;
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getAccessToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  };

  try {
    const response = await fetch(BASE_URL + endpoint, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};
