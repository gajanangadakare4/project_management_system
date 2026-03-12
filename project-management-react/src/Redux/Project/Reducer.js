import * as actionTypes from "./ActionTypes";

const initialState = {
  projects: [],
  projectDetails: null,
  searchProjects: [],
  loading: false,
  error: null,
};

export const projectReducer = (state = initialState, action) => {
  switch (action.type) {

    // ================= ALL REQUESTS =================
    case actionTypes.FETCH_PROJECTS_REQUEST:
    case actionTypes.FETCH_PROJECT_BY_ID_REQUEST:
    case actionTypes.CREATE_PROJECT_REQUEST:
    case actionTypes.DELETE_PROJECT_REQUEST:
    case actionTypes.SEARCH_PROJECT_REQUEST:
    case actionTypes.INVITE_TO_PROJECT_REQUEST:
    case actionTypes.ACCEPT_INVITATION_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    // ================= FETCH ALL =================
    case actionTypes.FETCH_PROJECTS_SUCCESS:
      return {
        ...state,
        loading: false,
        projects: Array.isArray(action.payload) ? action.payload : [],
      };

    // ================= FETCH BY ID =================
    case actionTypes.FETCH_PROJECT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        projectDetails: action.payload,
      };

    // ================= CREATE =================
    case actionTypes.CREATE_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        projects: [...state.projects, action.payload],
      };

    // ================= DELETE =================
    case actionTypes.DELETE_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        projects: state.projects.filter(
          (project) => project.id !== action.payload
        ),
      };

    // ================= SEARCH =================
    case actionTypes.SEARCH_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        searchProjects: Array.isArray(action.payload) ? action.payload : [],
      };

    // ================= INVITE SUCCESS =================
    case actionTypes.INVITE_TO_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    case actionTypes.ACCEPT_INVITATION_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    // ================= FAILURES =================
    case actionTypes.FETCH_PROJECTS_FAILURE:
    case actionTypes.FETCH_PROJECT_BY_ID_FAILURE:
    case actionTypes.CREATE_PROJECT_FAILURE:
    case actionTypes.DELETE_PROJECT_FAILURE:
    case actionTypes.SEARCH_PROJECT_FAILURE:
    case actionTypes.INVITE_TO_PROJECT_FAILURE:
    case actionTypes.ACCEPT_INVITATION_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default projectReducer;