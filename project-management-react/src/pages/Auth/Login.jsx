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
import { login } from "@/Redux/Auth/Action";


const Login = () => {

  const dispatch=useDispatch()

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(login(data))
    console.log("login Project Data:", data);
  };

  return (
    <div className="space-y-5">
<h1 className="text-3xl font-bold text-center text-white">
  Login
</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

{/* fullName field */}
           {/* <FormField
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
          /> */}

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
            Login
          </Button>

        </form>
      </Form>
    </div>
  );
};

export default Login;
