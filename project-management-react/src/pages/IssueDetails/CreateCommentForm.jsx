import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createComment } from "@/Redux/Comment/Action";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

  
const CreateCommentForm = ({issueId}) => {
  const dispatch = useDispatch()

      const form = useForm({
        defaultValues: {
          content: "",
        },
      });
    
      const onSubmit = (data) => {
      dispatch(createComment({content:data.content, issueId}))
        console.log("Create Project Data:", data);
      };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
          {/* Project Name */}
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem >

                <div className="flex gap-2">
                 <div >
                    <Avatar>
                        <AvatarFallback>C</AvatarFallback>
                    </Avatar>
                </div>
                <FormControl>
                  <Input
                    {...field}
                    type='text'
                    placeholder="Add comment here.."
                    className="w-[20rem]"
                  />
                </FormControl>
                </div>

               
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit */}
             <Button type="submit" >
              Save
            </Button>

        </form>
      </Form>
    </div>
  )
}

export default CreateCommentForm
