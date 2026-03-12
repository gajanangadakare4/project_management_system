import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createIssue } from "@/Redux/Issue/Action";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

const CreateIssueForm = ({ status }) => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const form = useForm({
    defaultValues: {
      issueName: "",
      description: "",
      priority: "",
      assignee: null,
    },
  });

  const onSubmit = (data) => {
    dispatch(
      createIssue({
        title: data.issueName,
        description: data.description,
        projectId: id,
        status: status,              // coming from props
        priority: data.priority,     // if you add priority field
        assigneeId: data.assignee?.id || null,
      })
    );

    console.log("Issue created successfully:", data);

    form.reset();
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          
          <FormField
            control={form.control}
            name="issueName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Issue name.."
                    className="border w-full border-gray-700 py-5 px-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Description.."
                    className="border w-full border-gray-700 py-5 px-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full mt-5">
            Create Issue
          </Button>

        </form>
      </Form>
    </div>
  );
};

export default CreateIssueForm;