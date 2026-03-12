// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { TrashIcon } from "@radix-ui/react-icons";
// import React from "react";

// const CommentCard = (item) => {
//   return (
//     <div className="flex justify-between">
//       <div className="flex items-center gap-4 ">
//         <Avatar>
//           <AvatarFallback>G</AvatarFallback>
//         </Avatar>

//         <div className="space-y-1">
//           <p>CodeMaster</p>
//           <p>{item.content}</p>
//         </div>
//       </div>
//       <Button className="rounded-full" variant="ghost" size="icon">
//         <TrashIcon />
//       </Button>
//     </div>
//   );
// };

// export default CommentCard;


// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { deleteComment } from "@/Redux/Comment/Action";
// import { TrashIcon } from "@radix-ui/react-icons";
// import React from "react";
// import { useDispatch } from "react-redux";

// const CommentCard = ({ comment }) => {
//   const dispatch = useDispatch();

//   // const handleDelete = () => {
//   //   dispatch(deleteComment({commentId: comment.id}))
//   // }

//   return (
//     <div className="flex justify-between">
//       <div className="flex items-center gap-4 ">
//         <Avatar>
//           <AvatarFallback>
//             {comment?.user?.fullName?.charAt(0) || "U"}
//           </AvatarFallback>
//         </Avatar>

//         <div className="space-y-1">
//           <p>{comment?.user?.fullName || "User"}</p>
//           <p>{comment?.content}</p>
//         </div>
//       </div>

//       <Button className="rounded-full" variant="ghost" size="icon">
//         <TrashIcon  />
//       </Button>
//     </div>
//   );
// };

// export default CommentCard;

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { deleteComment } from "@/Redux/Comment/Action";
import { TrashIcon } from "@radix-ui/react-icons";
import React from "react";
import { useDispatch } from "react-redux";

const CommentCard = ({ comment }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (!comment?.id) return;
    dispatch(deleteComment(comment.id));
  };

  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-4 ">
        <Avatar>
          <AvatarFallback>
            {comment?.user?.fullName?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="space-y-1">
          <p>{comment?.user?.fullName || "User"}</p>
          <p>{comment?.content}</p>
        </div>
      </div>

      <Button
        onClick={handleDelete}
        className="rounded-full"
        variant="ghost"
        size="icon"
      >
        <TrashIcon />
      </Button>
    </div>
  );
};

export default CommentCard;