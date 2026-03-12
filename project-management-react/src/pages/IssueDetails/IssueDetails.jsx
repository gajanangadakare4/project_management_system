// import { ScrollArea } from "@/components/ui/scroll-area";


// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useParams } from "react-router-dom";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getIssueById, updateIssueStatus } from "@/Redux/Issue/Action";
// import CreateCommentForm from "./CreateCommentForm";
// import CommentCard from "./CommentCard";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";

// const IssueDetails = () => {
//   const { projectId, issueId } = useParams();
//   const dispatch = useDispatch();

//   const { issue, loading } = useSelector((store) => store.issue);

//   // 🔥 Fetch issue when page loads
//   useEffect(() => {
//     if (issueId) {
//       dispatch(getIssueById(issueId));
//     }
//   }, [dispatch, issueId]);

//   // 🔥 Update status
//   const handleUpdateIssueStatus = (status) => {
//     dispatch(updateIssueStatus(issueId, status));
//   };

//   if (loading || !issue) return <p className="px-20 py-10">Loading...</p>;

//   return (
//     <div className="px-20 py-8 text-gray-400">
//       <div className="flex justify-between border p-10 rounded-lg">

//         {/* LEFT SIDE */}
//         <ScrollArea className="h-[80vh] w-[60%]">
//           <div>
//             <h1 className="text-lg font-semibold text-gray-400">
//               {issue.title}
//             </h1>

//             <div className="py-5">
//               <h2 className="font-semibold text-gray-400">Description</h2>
//               <p className="text-gray-400 text-sm mt-3">
//                 {issue.description}
//               </p>
//             </div>

//             <div className="mt-5">
//               <h1 className="pb-3">Activity</h1>
//               <Tabs defaultValue="comments" className="w-[400px]">
//                 <TabsList className="mb-5">
//                   <TabsTrigger value="all">All</TabsTrigger>
//                   <TabsTrigger value="comments">Comments</TabsTrigger>
//                   <TabsTrigger value="history">History</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="all">
//                   Activity will appear here
//                 </TabsContent>

//                 <TabsContent value="comments">
//                   <CreateCommentForm issueId={issueId} />

//                   <div className="mt-8 space-y-6">
//                     {issue.comments?.map((comment) => (
//                       <CommentCard key={comment.id} comment={comment} />
//                     ))}
//                   </div>
//                 </TabsContent>

//                 <TabsContent value="history">
//                   Issue history will appear here
//                 </TabsContent>
//               </Tabs>
//             </div>
//           </div>
//         </ScrollArea>

//         {/* RIGHT SIDE */}
//         <div className="w-full lg:w-[30%] space-y-2">

//           {/* Status Dropdown */}
//           <Select onValueChange={handleUpdateIssueStatus}>
//             <SelectTrigger className="w-[180px]">
//               <SelectValue placeholder={issue.status || "Select Status"} />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectGroup>
//                 <SelectItem value="pending">To Do</SelectItem>
//                 <SelectItem value="in_progress">In Progress</SelectItem>
//                 <SelectItem value="done">Done</SelectItem>
//               </SelectGroup>
//             </SelectContent>
//           </Select>

//           <div className="border rounded-lg">
//             <p className="border-b py-3 px-5">Details</p>

//             <div className="p-5">
//               <div className="space-y-7">

//                 {/* Assignee */}
//                 <div className="flex gap-10 items-center">
//                   <p className="w-[7rem]">Assignee</p>
//                   <div className="flex items-center gap-3">
//                     <Avatar className="h-8 w-8 text-xs">
//                       <AvatarFallback>
//                         {issue.assignee?.fullName?.charAt(0) || "U"}
//                       </AvatarFallback>
//                     </Avatar>
//                     <p>{issue.assignee?.fullName || "Unassigned"}</p>
//                   </div>
//                 </div>

//                 {/* Labels */}
//                 <div className="flex gap-10 items-center">
//                   <p className="w-[7rem]">Labels</p>
//                   <p>{issue.labels?.length ? issue.labels.join(", ") : "None"}</p>
//                 </div>

//                 {/* Status */}
//                 <div className="flex gap-10 items-center">
//                   <p className="w-[7rem]">Status</p>
//                   <Badge>{issue.status}</Badge>
//                 </div>

//                 {/* Release */}
//                 <div className="flex gap-10 items-center">
//                   <p className="w-[7rem]">Release</p>
//                   <p>{issue.releaseDate || "Not Scheduled"}</p>
//                 </div>

//                 {/* Reporter */}
//                 <div className="flex gap-10 items-center">
//                   <p className="w-[7rem]">Reporter</p>
//                   <div className="flex items-center gap-3">
//                     <Avatar className="h-8 w-8 text-xs">
//                       <AvatarFallback>
//                         {issue.reporter?.fullName?.charAt(0) || "R"}
//                       </AvatarFallback>
//                     </Avatar>
//                     <p>{issue.reporter?.fullName}</p>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default IssueDetails;

// import { ScrollArea } from "@/components/ui/scroll-area";

// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useParams } from "react-router-dom";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchIssueById, updateIssueStatus } from "@/Redux/Issue/Action";
// import CreateCommentForm from "./CreateCommentForm";
// import CommentCard from "./CommentCard";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";

// const IssueDetails = () => {
//   const { issueId } = useParams();
//   const dispatch = useDispatch();
//   const { issue, loading } = useSelector((store) => store.issue);

//   useEffect(() => {
//     if (issueId) {
//       dispatch(fetchIssueById(issueId));
//     }
//   }, [dispatch, issueId]);

//   const handleUpdateIssueStatus = (status) => {
//     dispatch(updateIssueStatus({ id: issueId, status }));
//   };

//   if (loading || !issue) return <p className="px-20 py-10">Loading...</p>;

//   return (
//     <div className="px-20 py-8 text-gray-400">
//       <div className="flex justify-between border p-10 rounded-lg">

//         <ScrollArea className="h-[80vh] w-[60%]">
//           <div>
//             <h1 className="text-lg font-semibold">
//               {issue.title}
//             </h1>

//             <div className="py-5">
//               <h2 className="font-semibold">Description</h2>
//               <p className="text-sm mt-3">
//                 {issue.description}
//               </p>
//             </div>

//             <div className="mt-5">
//               <Tabs defaultValue="comments" className="w-[400px]">
//                 <TabsList className="mb-5">
//                   <TabsTrigger value="comments">Comments</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="comments">
//                   <CreateCommentForm issueId={issueId} />

//                   <div className="mt-8 space-y-6">
//                     {issue.comments?.map((comment) => (
//                       <CommentCard key={comment.id} comment={comment} />
//                     ))}
//                   </div>
//                 </TabsContent>
//               </Tabs>
//             </div>
//           </div>
//         </ScrollArea>

//         <div className="w-[30%] space-y-2">
//           <Select onValueChange={handleUpdateIssueStatus}>
//             <SelectTrigger className="w-[180px]">
//               <SelectValue placeholder={issue.status} />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectGroup>
//                 <SelectItem value="pending">To Do</SelectItem>
//                 <SelectItem value="in_progress">In Progress</SelectItem>
//                 <SelectItem value="done">Done</SelectItem>
//               </SelectGroup>
//             </SelectContent>
//           </Select>

//           <div className="border rounded-lg">
//             <p className="border-b py-3 px-5">Details</p>

//             <div className="p-5 space-y-7">
//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Assignee</p>
//                 <p>{issue.assignee?.fullName || "Unassigned"}</p>
//               </div>

//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Status</p>
//                 <Badge>{issue.status}</Badge>
//               </div>

//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Reporter</p>
//                 <p>{issue.reporter?.fullName}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default IssueDetails;


// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchIssueById, updateIssueStatus } from "../Redux/Issue/Action";
// import { useParams } from "react-router-dom";

// const IssueDetails = () => {
//   const { issueId } = useParams();
//   const dispatch = useDispatch();
//   const { issue } = useSelector((state) => state.issue);

//   useEffect(() => {
//     dispatch(fetchIssueById(issueId));
//   }, [dispatch, issueId]);

//   const handleStatusChange = (status) => {
//     dispatch(updateIssueStatus({ id: issueId, status }));
//   };

//   if (!issue) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2>{issue.issueName}</h2>
//       <p>{issue.description}</p>
//       <p>Status: {issue.status}</p>

//       <button onClick={() => handleStatusChange("OPEN")}>Open</button>
//       <button onClick={() => handleStatusChange("IN_PROGRESS")}>In Progress</button>
//       <button onClick={() => handleStatusChange("DONE")}>Done</button>
//     </div>
//   );
// };

// export default IssueDetails;




// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useParams } from "react-router-dom";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchIssueById, updateIssueStatus } from "@/Redux/Issue/Action";
// import CreateCommentForm from "./CreateCommentForm";
// import CommentCard from "./CommentCard";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";

// const IssueDetails = () => {
//   const { issueId } = useParams();
//   const dispatch = useDispatch();
//   const { issue, loading } = useSelector((store) => store.issue);

//   useEffect(() => {
//     if (issueId) {
//       dispatch(fetchIssueById(issueId));
//     }
//   }, [dispatch, issueId]);

//   const handleUpdateIssueStatus = (status) => {
//     dispatch(updateIssueStatus({ id: issueId, status }));
//   };

//   if (loading || !issue) {
//     return <p className="px-20 py-10 text-gray-400">Loading...</p>;
//   }

//   return (
//     <div className="px-20 py-8 text-gray-400">
//       <div className="flex justify-between border p-10 rounded-lg">

//         {/* LEFT SIDE */}
//         <ScrollArea className="h-[80vh] w-[60%]">
//           <div>
//             <h1 className="text-lg font-semibold">
//               {issue?.title}
//             </h1>

//             <div className="py-5">
//               <h2 className="font-semibold">Description</h2>
//               <p className="text-sm mt-3">
//                 {issue?.description}
//               </p>
//             </div>

//             <div className="mt-5">
//               <Tabs defaultValue="comments" className="w-[400px]">
//                 <TabsList className="mb-5">
//                   <TabsTrigger value="comments">Comments</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="comments">
//                   <CreateCommentForm issueId={issueId} />

//                   <div className="mt-8 space-y-6">
//                     {issue?.comments?.length > 0 ? (
//                       issue.comments.map((comment) => (
//                         <CommentCard
//                           key={comment.id}
//                           comment={comment}
//                         />
//                       ))
//                     ) : (
//                       <p className="text-sm text-gray-500">
//                         No comments yet.
//                       </p>
//                     )}
//                   </div>
//                 </TabsContent>
//               </Tabs>
//             </div>
//           </div>
//         </ScrollArea>

//         {/* RIGHT SIDE */}
//         <div className="w-[30%] space-y-5">

//           {/* STATUS SELECT */}
//           <Select onValueChange={handleUpdateIssueStatus}>
//             <SelectTrigger className="w-[180px]">
//               <SelectValue placeholder={issue?.status} />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectGroup>
//                 {/* Make sure values match backend enum */}
//                 <SelectItem value="PENDING">To Do</SelectItem>
//                 <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
//                 <SelectItem value="DONE">Done</SelectItem>
//               </SelectGroup>
//             </SelectContent>
//           </Select>

//           {/* DETAILS CARD */}
//           <div className="border rounded-lg">
//             <p className="border-b py-3 px-5">Details</p>

//             <div className="p-5 space-y-7">

//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Assignee</p>
//                 <p>{issue?.assignee?.fullName || "Unassigned"}</p>
//               </div>

//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Status</p>
//                 <Badge>{issue?.status}</Badge>
//               </div>

//               <div className="flex gap-10 items-center">
//                 <p className="w-[7rem]">Reporter</p>
//                 <p>{issue?.reporter?.fullName || "N/A"}</p>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default IssueDetails;


import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchIssueById, updateIssueStatus } from "@/Redux/Issue/Action";
import CreateCommentForm from "./CreateCommentForm";
import CommentCard from "./CommentCard";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { fetchComments } from "@/Redux/Comment/Action";

const IssueDetails = () => {
  const { issueId } = useParams();
  const dispatch = useDispatch();
  // const { issue, comment, loading } = useSelector((store) => store.issue);

  const { issue, loading } = useSelector((store) => store.issue);
  const { comments } = useSelector((store) => store.comment);
  // ✅ FIX 1: correct action name
  useEffect(() => {
    if (issueId) {
      dispatch(fetchIssueById(issueId));
      dispatch(fetchComments(issueId))
    }
  }, [dispatch, issueId]);

  // ✅ FIX 2: correct update format
  const handleUpdateIssueStatus = (status) => {
    dispatch(updateIssueStatus({ id: issueId, status }));
  };

  if (loading || !issue) return <p className="px-20 py-10">Loading...</p>;

  return (
    <div className="px-20 py-8 text-gray-400">
      <div className="flex justify-between border p-10 rounded-lg">

        {/* LEFT SIDE */}
        <ScrollArea className="h-[80vh] w-[60%]">
          <div>
            <h1 className="text-lg font-semibold text-gray-400">
              {issue.title}
            </h1>

            <div className="py-5">
              <h2 className="font-semibold text-gray-400">Description</h2>
              <p className="text-gray-400 text-sm mt-3">
                {issue.description}
              </p>
            </div>

            <div className="mt-5">
              <h1 className="pb-3">Activity</h1>
              <Tabs defaultValue="comments" className="w-[400px]">
                <TabsList className="mb-5">
                  {/* <TabsTrigger value="all">All</TabsTrigger> */}
                  <TabsTrigger value="comments">Comments</TabsTrigger>
                  {/* <TabsTrigger value="history">History</TabsTrigger> */}
                </TabsList>

                {/* <TabsContent value="all">
                  Activity will appear here
                </TabsContent> */}

                <TabsContent value="comments">
                  <CreateCommentForm issueId={issueId} />

                  <div className="mt-8 space-y-6">
                    {comments?.map((comment) => (
                      <CommentCard
                        key={comment.id || `${comment.userId}-${comment.createdAt}`}  // ✅ FIX 3 (safe key)
                        comment={comment}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="history">
                  Issue history will appear here
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </ScrollArea>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[30%] space-y-2">

          {/* Status Dropdown */}
          <Select onValueChange={handleUpdateIssueStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={issue.status || "Select Status"} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {/* ✅ FIX 4: match backend enum values */}
                <SelectItem value="PENDING">To Do</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="DONE">Done</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <div className="border rounded-lg">
            <p className="border-b py-3 px-5">Details</p>

            <div className="p-5">
              <div className="space-y-7">

                {/* Assignee */}
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Assignee</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 text-xs">
                      <AvatarFallback>
                        {issue.assignee?.fullName?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <p>{issue.assignee?.fullName || "Unassigned"}</p>
                  </div>
                </div>

                {/* Labels */}
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Labels</p>
                  <p>{issue.labels?.length ? issue.labels.join(", ") : "None"}</p>
                </div>

                {/* Status */}
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Status</p>
                  <Badge>{issue.status}</Badge>
                </div>

                {/* Release */}
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Release</p>
                  <p>{issue.releaseDate || "Not Scheduled"}</p>
                </div>

                {/* Reporter */}
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Reporter</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 text-xs">
                      <AvatarFallback>
                        {issue.reporter?.fullName?.charAt(0) || "R"}
                      </AvatarFallback>
                    </Avatar>
                    <p>{issue.reporter?.fullName}</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default IssueDetails;