import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { useDispatch } from "react-redux";
import { register } from "@/Redux/Auth/Action";


const Signup = () => {

  

  const dispatch = useDispatch();

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      
    },
  });

  // const onSubmit = (data) => {
  //   dispatch(register(data));
  //   console.log("Create Project Data:", data);
  // };

  const onSubmit = (data) => {
  console.log("Form Data:", data);
  dispatch(register(data)); }

  return (
    <div className="space-y-5">
     <h1 className="text-3xl font-bold text-center text-white">
  Signup
</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

{/* fullName field */}
           <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="fullName.."
                    className="border w-full border-gray-700 py-5 px-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

{/* email field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="email.."
                    className="border w-full border-gray-700 py-5 px-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

            {/* Password filed */}
           <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="password.."
                    className="border w-full border-gray-700 py-5 px-5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full mt-5">
            Register
          </Button>

        </form>
      </Form>
    </div>
  );
};

export default Signup;
