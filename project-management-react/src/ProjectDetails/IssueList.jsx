import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import React, { useEffect } from "react";
import IssueCard from "./IssueCard";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@radix-ui/react-icons";
import CreateIssueForm from "./CreateIssueForm";
import { useDispatch, useSelector } from "react-redux";
import { fetchIssues } from "@/Redux/Issue/Action";
import { useParams } from "react-router-dom";

const IssueList = ({ title, status }) => {
  const dispatch = useDispatch();
  // const {issue}=useSelector(store=>store)
  const issue = useSelector((state) => state.issue);

  const {id}=useParams();

  useEffect(()=>{
    dispatch(fetchIssues(id))
  },[id])
  return (
    <div>
      <Dialog>
        <Card className="w-full md:w-[300px] lg:w-[310px]">
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent className="px-2">
            <div className="space-y-2">
             {/* {issue.issues.map((item)=> <IssueCard projectId={id} item={item} key={item.id} />) } */}
            {issue?.issues
  ?.filter((item) => item.status === status)
  ?.map((item) => (
    <IssueCard projectId={id} item={item} key={item.id} />
))}
            </div>
          </CardContent>
          <CardFooter>
            <DialogTrigger>
              <Button
                variant="outline"
                className="w-full flex items-center gap-2"
              >
                <PlusIcon/>
                Create Issue
              </Button>
            </DialogTrigger>
          </CardFooter>
        </Card>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Create New Issue</DialogTitle>
            </DialogHeader>
            <CreateIssueForm status={status}/>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default IssueList;


// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchIssues } from "../Redux/Issue/Action";

// const IssueList = ({ projectId }) => {
//   const dispatch = useDispatch();
//   const { issues } = useSelector((state) => state.issue);

//   useEffect(() => {
//     if (projectId) {
//       dispatch(fetchIssues(projectId));
//     }
//   }, [dispatch, projectId]);

//   return (
//     <div>
//       {issues.map((issue) => (
//         <div key={issue.id}>  {/* ✅ UNIQUE KEY */}
//           <h3>{issue.issueName}</h3>
//           <p>{issue.description}</p>
//           <p>Status: {issue.status}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default IssueList;
