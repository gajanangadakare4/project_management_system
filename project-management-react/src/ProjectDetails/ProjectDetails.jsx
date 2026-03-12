import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusIcon } from "@radix-ui/react-icons";
import InviteUserForm from "./InviteUserForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import IssueList from "./IssueList";
import ChatBox from "./ChatBox";
import { useEffect } from "react";
import { fetchProjectById } from "@/Redux/Project/Action";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ProjectDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const project = useSelector((state) => state.project.projectDetails);

  useEffect(() => {
    if (id) {
      dispatch(fetchProjectById(id));
    }
  }, [dispatch, id]);

  // ✅ Loading guard
  if (!project) {
    return <div className="p-10 text-gray-400">Loading project...</div>;
  }

  return (
    <div className="mt-5 lg:px-10">
      <div className="lg:flex gap-5 justify-between pb-4">
        <ScrollArea className="h-screen lg:w-[69%] pr-2">
          <div className="text-gray-400 pb-10 w-full">
            <h1 className="text-lg font-semibold pb-5">
              {project.name}
            </h1>

            <div className="space-y-5 pb-10 text-sm">
              <p className="w-full md:max-w-lg lg:max-w-xl">
                {project.description}
              </p>

              <div className="flex">
                <p className="w-36">Project Lead :</p>
                <p>{project.owner?.fullName}</p>
              </div>

              <div className="flex items-center">
                <p className="w-36">Members :</p>

                <div className="flex items-center gap-2">
                  {project.team?.map((member) => (
                    <Avatar key={member.id} className="cursor-pointer">
                      <AvatarFallback>
                        {member.fullName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>

                {/* ✅ Correct Accessible Dialog */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      variant="outline"
                      className="ml-2"
                    >
                      <span>Invite</span>
                      <PlusIcon className="w-3 h-3 ml-1" />
                    </Button>
                  </DialogTrigger>

                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Invite User</DialogTitle>
                      <DialogDescription>
                        Send an invitation to a user to join this project.
                      </DialogDescription>
                    </DialogHeader>

                    <InviteUserForm />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="flex">
                <p className="w-36">Category :</p>
                <p>{project.category}</p>
              </div>

              <div className="flex">
                <p className="w-36">Project Lead Name :</p>
                <Badge>{project.owner?.fullName}</Badge>
              </div>
            </div>

            <section>
              <p className="py-5 border-b text-lg -tracking-wider">
                Tasks
              </p>

              <div className="lg:flex md:flex gap-3 justify-between py-5">
                <IssueList status="PENDING" title="Todo List" />
                <IssueList status="IN_PROGRESS" title="In Progress" />
                <IssueList status="DONE" title="Done" />
              </div>
            </section>
          </div>
        </ScrollArea>

        <div className="lg:w-[30%] rounded-md sticky right-5 top-0">
          <ChatBox />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;