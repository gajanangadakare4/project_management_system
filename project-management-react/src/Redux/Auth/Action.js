import { API_BASE_URL } from "@/Config/api";
import {
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_FAILURE,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
} from "./ActionType";
import axios from "axios";

// Ensure Axios sends cookies/credentials if needed
axios.defaults.withCredentials = true;

// -------------------- REGISTER --------------------
export const register = (userData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });

  try {
    const { data } = await axios.post(`${API_BASE_URL}/auth/signup`, userData);

    if (data.jwt) localStorage.setItem("jwt", data.jwt);

    dispatch({ type: REGISTER_SUCCESS, payload: data });
    console.log("Register Success:", data);

  } catch (error) {
    dispatch({
      type: REGISTER_FAILURE,
      payload: error.response?.data?.message || "Something went wrong",
    });
    console.log("Register Error:", error.response?.data);
  }
};

// -------------------- LOGIN --------------------
export const login = (userData) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  try {
    const { data } = await axios.post(`${API_BASE_URL}/auth/signin`, userData);

    if (data.jwt) {
      localStorage.setItem("jwt", data.jwt);
      dispatch({ type: LOGIN_SUCCESS, payload: data });

      dispatch(getUser()); // fetch profile
    }

    console.log("Login Success:", data);

  } catch (error) {
    dispatch({
      type: LOGIN_FAILURE,
      payload: error.response?.data?.message || "Login failed",
    });
    console.log("Login Error:", error.response?.data);
  }
};

// -------------------- GET USER --------------------
export const getUser = () => async (dispatch) => {
  const token = localStorage.getItem("jwt");
  if (!token) return;

  dispatch({ type: GET_USER_REQUEST });

  try {
    const { data } = await axios.get(`${API_BASE_URL}/api/users/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    dispatch({ type: GET_USER_SUCCESS, payload: data });
    console.log("User Success:", data);

  } catch (error) {
    console.log("Get User Error:", error.response?.data);
  }
};

// -------------------- LOGOUT --------------------
export const logout = () => async (dispatch) => {
  dispatch({ type: LOGOUT });
  localStorage.clear();
};