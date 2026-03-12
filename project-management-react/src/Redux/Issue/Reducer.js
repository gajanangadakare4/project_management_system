//  import * as actionTypes from "./ActionTypes";

// // const initialState = {
// //     messages: [],
// //     loading: false,
// //     error: null,
// //     chat: null,
// // };

// const initialState = {
//     messages: [],
//     issues: [],   // ✅ ADD THIS
//     loading: false,
//     error: null,
//     chat: null,
// };



// const issueReducer = (state = initialState, action)=>{
//     switch(action.type) {
//         case actionTypes.FETCH_ISSUES_REQUEST:
//         case actionTypes.CREATE_ISSUE_REQUEST:
//         case actionTypes.DELETE_ISSUE_REQUEST:
//         case actionTypes.FETCH_ISSUES_BY_ID_REQUEST:
//         case actionTypes.ASSIGNED_ISSUE_TO_USER_REQUEST:
//             return {
//                 ...state,
//                 loading: true,
//                 error: null,
//             };
//         case actionTypes.FETCH_ISSUES_SUCCESS:
//             return{
//                 ...state,
//                 loading:false,
//                 issues: action.issues,
//             };
//         case actionTypes.FETCH_ISSUES_BY_ID_SUCCESS:
//         case actionTypes.UPDATE_ISSUE_STATUS_SUCCESS:
//             return {
//                 ...state,
//                 loading: false,
//                 issueDetails: action.issues,
//             };
//         case actionTypes.CREATE_ISSUE_SUCCESS:
//             return {
//                 ...state,
//                 loading: false,
//                 issues: [...state.issues, action.issue],
//             };
//         case actionTypes.ASSIGNED_ISSUE_TO_USER_SUCCESS:
//             return {
//                 ...state,
//                 loading: false,
//                 issues: state.issues.map((issue) =>
//                 issue.id == action.issue.id ? action.issue : issue
//             ),
//             };
//         // case actionTypes.DELETE_ISSUE_SUCCESS:
//         //     return {
//         //         ...state,
//         //         loading: false,
//         //         issues:state.issues.filter((issue)=> issue.id !== action.issueId),
//         //     };
//         case actionTypes.DELETE_ISSUE_SUCCESS:
//     return {
//         ...state,
//         loading: false,
//         issues: state.issues.filter(
//             (issue) => issue.id !== action.issueId
//         ),
//     };

//         case actionTypes.FETCH_ISSUES_FAILURE:
//         case actionTypes.CREATE_ISSUE_FAILURE:
//         case actionTypes.DELETE_ISSUE_FAILURE:
//         case actionTypes.ASSIGNED_ISSUE_TO_USER_FAILURE:
//             return {
//                 ...state,
//                 loading: false,
//                 error: action.error,
//             };
//         default:
//             return state;
//     }
// };

// export default issueReducer;

// src/Redux/Issue/Reducer.js

// import * as actionTypes from "./ActionTypes";

// const initialState = {
//   issues: [],
//   issue: null,
//   loading: false,
//   error: null,
// };

// const issueReducer = (state = initialState, action) => {
//   switch (action.type) {

//     // FETCH ALL
//     case actionTypes.FETCH_ISSUES_REQUEST:
//       return { ...state, loading: true };

//     case actionTypes.FETCH_ISSUES_SUCCESS:
//       return {
//         ...state,
//         loading: false,
//         issues: action.issues,
//       };

//     case actionTypes.FETCH_ISSUES_FAILURE:
//       return {
//         ...state,
//         loading: false,
//         error: action.error,
//       };

//     // FETCH BY ID
//     case actionTypes.FETCH_ISSUE_BY_ID_REQUEST:
//       return { ...state, loading: true };

//     case actionTypes.FETCH_ISSUES_BY_ID_SUCCESS:
//       return {
//         ...state,
//         loading: false,
//         issue: action.issue,
//       };

//     case actionTypes.FETCH_ISSUES_BY_ID_FAILURE:
//       return {
//         ...state,
//         loading: false,
//         error: action.error,
//       };

//     // UPDATE STATUS
//     case actionTypes.UPDATE_ISSUE_STATUS_SUCCESS:
//       return {
//         ...state,
//         issue: action.issue,
//       };

//     // CREATE
//     case actionTypes.CREATE_ISSUE_SUCCESS:
//       return {
//         ...state,
//         issues: [...state.issues, action.issue],
//       };

//     // DELETE
//     case actionTypes.DELETE_ISSUE_SUCCESS:
//       return {
//         ...state,
//         issues: state.issues.filter(
//           (issue) => issue.id !== action.issueId
//         ),
//       };

//     default:
//       return state;
//   }
// };

// export default issueReducer;

import * as actionTypes from "./ActionTypes";

const initialState = {
  issues: [],
  issue: null,
  loading: false,
  error: null,
};

const issueReducer = (state = initialState, action) => {
  switch (action.type) {

    case actionTypes.FETCH_ISSUES_REQUEST:
    case actionTypes.FETCH_ISSUE_BY_ID_REQUEST:
    case actionTypes.CREATE_ISSUE_REQUEST:
    case actionTypes.UPDATE_ISSUE_STATUS_REQUEST:
    case actionTypes.DELETE_ISSUE_REQUEST:
      return { ...state, loading: true, error: null };

    case actionTypes.FETCH_ISSUES_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: action.issues,
      };

    case actionTypes.FETCH_ISSUE_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        issue: action.issue,
      };

    case actionTypes.CREATE_ISSUE_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: [...state.issues, action.issue],
      };

    case actionTypes.UPDATE_ISSUE_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: state.issues.map((issue) =>
          issue.id === action.issue.id ? action.issue : issue
        ),
        issue: action.issue,
      };

    case actionTypes.DELETE_ISSUE_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: state.issues.filter(
          (issue) => issue.id !== action.issueId
        ),
      };

    case actionTypes.FETCH_ISSUES_FAILURE:
    case actionTypes.FETCH_ISSUE_BY_ID_FAILURE:
    case actionTypes.CREATE_ISSUE_FAILURE:
    case actionTypes.UPDATE_ISSUE_STATUS_FAILURE:
    case actionTypes.DELETE_ISSUE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default issueReducer;