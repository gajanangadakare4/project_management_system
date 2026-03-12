// import { Button } from "@/components/ui/button";
// import { DialogClose } from "@/components/ui/dialog";
// import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { inviteToProject } from "@/Redux/Project/Action";
// import { useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";
// import { useParams } from "react-router-dom";

// const InviteUserForm = () => {
//   const dispatch = useDispatch();
//   const {id} = useParams();
//   const form = useForm({
//     defaultValues: {
//       email: "",
//     },
//   });

//   const onSubmit = (data) => {
//     dispatch(inviteToProject({email:data.email, projectId:id}))
//     console.log("Create Project Data:", data);
//   };

//   return (
//     <div>
//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
//           {/* Project Name */}
//           <FormField
//             control={form.control}
//             name="email"
//             render={({ field }) => (
//               <FormItem>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     type='text'
//                     placeholder="user email.."
//                     className="border w-full border-gray-700 py-5 px-5"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           {/* Submit */}
//           <DialogClose>
//             <Button type="submit" className="w-full mt-5">
//               Invite User
//             </Button>
//           </DialogClose>
//         </form>
//       </Form>
//     </div>
//   );
// };

// export default InviteUserForm;

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { inviteToProject } from "@/Redux/Project/Action";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

const InviteUserForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const form = useForm({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(
        inviteToProject({
          email: data.email,
          projectId: id,
        })
      );

      form.reset();

      if (onClose) onClose(); // close dialog after success
    } catch (error) {
      console.error("Invite failed:", error);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="email"
          rules={{ required: "Email is required" }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder="User email..."
                  className="border w-full border-gray-700 py-5 px-5"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full mt-5">
          Invite User
        </Button>
      </form>
    </Form>
  );
};

export default InviteUserForm;