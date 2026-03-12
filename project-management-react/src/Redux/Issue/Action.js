import api from '@/Config/api';
import * as actionTypes from './ActionTypes';

//action for fetching issues

// export const fetchIssues = (id) => {
//     return async (dispatch) => {
//         dispatch({ type: actionTypes.FETCH_ISSUES_REQUEST});
//         try {
//             const response = await api.get(`/api/issues/project/${id}`);
//             console.log("fetch issues", response.data);
//             dispatch({
//                 type: actionTypes.FETCH_ISSUES_SUCCESS,
//                 issues: response.data,
//             });
//         } catch (error) {
//             dispatch({
//                 type: actionTypes.FETCH_ISSUES_FAILURE,
//                 error: error.message,
//             });
            
//         }
//     };
// };

//FETCH ALL ISSUES
export const fetchIssues = (projectId) => async (dispatch) => {
  dispatch({ type: actionTypes.FETCH_ISSUES_REQUEST });

  try {
    const response = await api.get(`/api/issues/project/${projectId}`);

    dispatch({
      type: actionTypes.FETCH_ISSUES_SUCCESS,
      issues: response.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.FETCH_ISSUES_FAILURE,
      error: error.message,
    });
  }
};


//fetch issue by id
// export const fetchIssueById = (id) => {
//     return async (dispatch) => {
//         dispatch({type: actionTypes.FETCH_ISSUES_BY_ID_REQUEST});
//         try {
//             const response = await api.get(`/api/issues/${id}`);
//             console.log("fetch issue by id", response.data);
//             dispatch({
//                 type: actionTypes.FETCH_ISSUES_BY_ID_SUCCESS,
//                 issues: response.data,
//             });
//         } catch (error) {
//             dispatch({
//                 type: actionTypes.FETCH_ISSUES_BY_ID_FAILURE,
//                 error: error.message,
//             });
            
//         }
//     };
// };

// FETCH ISSUE BY ID
export const fetchIssueById = (issueId) => async (dispatch) => {
  dispatch({ type: actionTypes.FETCH_ISSUE_BY_ID_REQUEST });

  try {
    const response = await api.get(`/api/issues/${issueId}`);

    dispatch({
      type: actionTypes.FETCH_ISSUE_BY_ID_SUCCESS,
      issue: response.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.FETCH_ISSUE_BY_ID_FAILURE,
      error: error.message,
    });
  }
};

//update issue status

// export const updateIssueStatus = ({id, status}) => {
//     return async (dispatch) => {
//         dispatch({ type: actionTypes.UPDATE_ISSUE_STATUS_REQUEST});
//         try {
//             const response = await api.put(`/api/issues/${id}/status/${status}`);
//             console.log("update issue status", response.data);
//             dispatch({
//                 type: actionTypes.UPDATE_ISSUE_STATUS_SUCCESS,
//                 issues: response.data,
//             });
//         } catch (error) {
//             dispatch({
//                 type: actionTypes.UPDATE_ISSUE_STATUS_FAILURE,
//                 error: error.message,
//             });
//         }
//     };
// };

// UPDATE ISSUE STATUS
export const updateIssueStatus = ({ id, status }) => async (dispatch) => {
  dispatch({ type: actionTypes.UPDATE_ISSUE_STATUS_REQUEST });

  try {
    const response = await api.put(`/api/issues/${id}/status/${status}`);

    dispatch({
      type: actionTypes.UPDATE_ISSUE_STATUS_SUCCESS,
      issue: response.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.UPDATE_ISSUE_STATUS_FAILURE,
      error: error.message,
    });
  }
};

//assigned user to issue
export const assignedUserToIssue = ({issueId, userId})=>{
    return async (dispatch) => {
        dispatch({type: actionTypes.ASSIGNED_ISSUE_TO_USER_REQUEST});
        try {
            const response = await api.put(`/api/issues/${issueId}/assignee/${userId}`);
            console.log("assigned issue ---", response.data);
            dispatch({
                type: actionTypes.ASSIGNED_ISSUE_TO_USER_SUCCESS,
                issue: response.data,
            });
        } catch (error) {
            console.log("error", error)
            dispatch({
                type: actionTypes.ASSIGNED_ISSUE_TO_USER_FAILURE,
                error: error.message,
            });
        }
    };
};

// Creating an issue
// export const createIssue = (issueData) => {
//     return async (dispatch) => {
//         dispatch({type: actionTypes.CREATE_ISSUE_REQUEST});
//         try {
//             const response = await api.post("/api/issues", issueData);
//             dispatch({
//                 type: actionTypes.CREATE_ISSUE_SUCCESS,
//                 issue: response.data,
//             });
//             console.log("issue created successfully", response.data)
//         } catch (error) {
//             dispatch({
//                 type: actionTypes.CREATE_ISSUE_FAILURE,
//                 error: error.message,
//             });
//         }
//     };
// };

// CREATE ISSUE
export const createIssue = (issueData) => async (dispatch) => {
  dispatch({ type: actionTypes.CREATE_ISSUE_REQUEST });

  try {
    const response = await api.post("/api/issues", issueData);

    dispatch({
      type: actionTypes.CREATE_ISSUE_SUCCESS,
      issue: response.data,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.CREATE_ISSUE_FAILURE,
      error: error.message,
    });
  }
};


// deleting the issue

// export const deleteIssue = (issueId) => {
//     return async (dispatch) => {
//         dispatch({ type: actionTypes.DELETE_ISSUE_REQUEST });

//         try {
//             await api.delete(`/api/issues/${issueId}`);

//             dispatch({
//                 type: actionTypes.DELETE_ISSUE_SUCCESS,
//                 issueId: issueId,
//             });

//             console.log("issue deleted successfully", issueId);

//         } catch (error) {
//             dispatch({
//                 type: actionTypes.DELETE_ISSUE_FAILURE,
//                 error: error.message,
//             });
//         }
//     };
// };

// DELETE ISSUE
export const deleteIssue = (issueId) => async (dispatch) => {
  dispatch({ type: actionTypes.DELETE_ISSUE_REQUEST });

  try {
    await api.delete(`/api/issues/${issueId}`);

    dispatch({
      type: actionTypes.DELETE_ISSUE_SUCCESS,
      issueId,
    });
  } catch (error) {
    dispatch({
      type: actionTypes.DELETE_ISSUE_FAILURE,
      error: error.message,
    });
  }
};


// import api from "@/Config/api";
// import * as actionTypes from "./ActionTypes";

// // ================= FETCH ALL ISSUES =================
// export const fetchIssues = (projectId) => {
//   return async (dispatch) => {
//     dispatch({ type: actionTypes.FETCH_ISSUES_REQUEST });

//     try {
//       const response = await api.get(`/api/issues/project/${projectId}`);

//       dispatch({
//         type: actionTypes.FETCH_ISSUES_SUCCESS,
//         issues: response.data,
//       });

//     } catch (error) {
//       dispatch({
//         type: actionTypes.FETCH_ISSUES_FAILURE,
//         error: error.message,
//       });
//     }
//   };
// };

// // ================= FETCH ISSUE BY ID =================
// export const fetchIssueById = (issueId) => {
//   return async (dispatch) => {
//     dispatch({ type: actionTypes.FETCH_ISSUE_BY_ID_REQUEST });

//     try {
//       const response = await api.get(`/api/issues/${issueId}`);

//       dispatch({
//         type: actionTypes.FETCH_ISSUE_BY_ID_SUCCESS,
//         issue: response.data, // ✅ single issue
//       });

//     } catch (error) {
//       dispatch({
//         type: actionTypes.FETCH_ISSUE_BY_ID_FAILURE,
//         error: error.message,
//       });
//     }
//   };
// };

// // ================= UPDATE ISSUE STATUS =================
// export const updateIssueStatus = ({ id, status }) => {
//   return async (dispatch) => {
//     dispatch({ type: actionTypes.UPDATE_ISSUE_STATUS_REQUEST });

//     try {
//       const response = await api.put(`/api/issues/${id}/status/${status}`);

//       dispatch({
//         type: actionTypes.UPDATE_ISSUE_STATUS_SUCCESS,
//         issue: response.data, // return updated issue
//       });

//     } catch (error) {
//       dispatch({
//         type: actionTypes.UPDATE_ISSUE_STATUS_FAILURE,
//         error: error.message,
//       });
//     }
//   };
// };

// // ================= CREATE ISSUE =================
// export const createIssue = (issueData) => {
//   return async (dispatch) => {
//     dispatch({ type: actionTypes.CREATE_ISSUE_REQUEST });

//     try {
//       const response = await api.post("/api/issues", issueData);

//       dispatch({
//         type: actionTypes.CREATE_ISSUE_SUCCESS,
//         issue: response.data,
//       });

//     } catch (error) {
//       dispatch({
//         type: actionTypes.CREATE_ISSUE_FAILURE,
//         error: error.message,
//       });
//     }
//   };
// };

// // ================= DELETE ISSUE =================
// export const deleteIssue = (issueId) => {
//   return async (dispatch) => {
//     dispatch({ type: actionTypes.DELETE_ISSUE_REQUEST });

//     try {
//       await api.delete(`/api/issues/${issueId}`);

//       dispatch({
//         type: actionTypes.DELETE_ISSUE_SUCCESS,
//         issueId,
//       });

//     } catch (error) {
//       dispatch({
//         type: actionTypes.DELETE_ISSUE_FAILURE,
//         error: error.message,
//       });
//     }
//   };
// };