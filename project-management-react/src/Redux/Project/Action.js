// actions/ProjectActions.js
import * as actionTypes from "./ActionTypes";
import api from "@/Config/api"; // Axios instance with JWT interceptor

// FETCH ALL PROJECTS
export const fetchProjects = (category, tag) => async (dispatch) => {
  dispatch({ type: actionTypes.FETCH_PROJECTS_REQUEST });

  try {
    const res = await api.get("/api/projects", { // ✅ added /api
      params: { category, tag },
    });

    dispatch({
      type: actionTypes.FETCH_PROJECTS_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.FETCH_PROJECTS_FAILURE,
      payload: error.message,
    });
  }
};

// FETCH PROJECT BY ID
export const fetchProjectById = (projectId) => async (dispatch) => {
  dispatch({ type: actionTypes.FETCH_PROJECT_BY_ID_REQUEST });

  try {
    const res = await api.get(`/api/projects/${projectId}`); // ✅ added /api

    dispatch({
      type: actionTypes.FETCH_PROJECT_BY_ID_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.FETCH_PROJECT_BY_ID_FAILURE,
      payload: error.message,
    });
  }
};

// CREATE PROJECT
export const createProject = (projectData) => async (dispatch) => {
  dispatch({ type: actionTypes.CREATE_PROJECT_REQUEST });

  try {
    const res = await api.post("/api/projects", projectData); // ✅ added /api

    dispatch({
      type: actionTypes.CREATE_PROJECT_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.CREATE_PROJECT_FAILURE,
      payload: error.message,
    });
  }
};

// UPDATE PROJECT
export const updateProject = (projectId, projectData) => async (dispatch) => {
  dispatch({ type: actionTypes.UPDATE_PROJECT_REQUEST });

  try {
    const res = await api.patch(`/api/projects/${projectId}`, projectData); // ✅ added /api

    dispatch({
      type: actionTypes.UPDATE_PROJECT_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.UPDATE_PROJECT_FAILURE,
      payload: error.message,
    });
  }
};

// DELETE PROJECT
export const deleteProject = (projectId) => async (dispatch) => {
  dispatch({ type: actionTypes.DELETE_PROJECT_REQUEST });

  try {
    await api.delete(`/api/projects/${projectId}`); // ✅ added /api

    dispatch({
      type: actionTypes.DELETE_PROJECT_SUCCESS,
      payload: projectId,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.DELETE_PROJECT_FAILURE,
      payload: error.message,
    });
  }
};

// SEARCH PROJECTS
export const searchProjects = (keyword) => async (dispatch) => {
  dispatch({ type: actionTypes.SEARCH_PROJECT_REQUEST });

  try {
    const res = await api.get("/api/projects/search", { // ✅ added /api
      params: { keyword },
    });

    dispatch({
      type: actionTypes.SEARCH_PROJECT_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.SEARCH_PROJECT_FAILURE,
      payload: error.message,
    });
  }
};

// INVITE TO PROJECT
export const inviteToProject = (inviteData) => async (dispatch) => {
  dispatch({ type: actionTypes.INVITE_TO_PROJECT_REQUEST });

  try {
    const res = await api.post("/api/projects/invite", inviteData); // ✅ added /api

    dispatch({
      type: actionTypes.INVITE_TO_PROJECT_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.INVITE_TO_PROJECT_FAILURE,
      payload: error.message,
    });
  }
};

// ACCEPT INVITATION
export const acceptInvitation = ({token, navigate}) => async (dispatch) => {
  dispatch({ type: actionTypes.ACCEPT_INVITATION_REQUEST });

  try {
    const res = await api.get("/api/projects/accept_invitation", { // ✅ added /api
      params: { token },
    });
    navigate("/project/"+ data.projectId)
    console.log("accept invitation", data)

    dispatch({
      type: actionTypes.ACCEPT_INVITATION_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.ACCEPT_INVITATION_FAILURE,
      payload: error.message,
    });
  }
};