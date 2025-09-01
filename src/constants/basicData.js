// File: src/constants/basicData.js
// This file contains basic data constants used throughout the application.

export const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:8000/api"
    : "https://api.venworldglobal.org/api";

export const WEB_URL =
  process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:8000"
    : "https://api.venworldglobal.org";

// https://api.venworldglobal.org/api

// export const API_URL =
//   process.env.NODE_ENV === "development"
//     ? "https://api.venworldglobal.org/api"
//     : "http://127.0.0.1:8000/api";

// export const WEB_URL =
//   process.env.NODE_ENV === "development"
//     ? "https://api.venworldglobal.org"
//     : "http://127.0.0.1:8000";


    // https://api.venworldglobal.org