import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Cross1Icon } from "@radix-ui/react-icons";

import {
  createProject,
  fetchProjects,
} from "@/Redux/Project/Action";

// Example tags array
const tags = [
  "react",
  "nextjs",
  "spring boot",
  "mysql",
  "mongodb",
  "angular",
  "python",
  "flask",
  "django",
  "javascript",
];

const CreateProjectModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch(); // ✅ FIXED

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      category: "",
      tags: [],
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(createProject(data));
      await dispatch(fetchProjects());

      form.reset();
      console.log("Project created successfully");
    } catch (error) {
      console.error("Error creating project:", error);
    } finally {
      setIsOpen(false);
    }
  };

  const handleTagsChange = (value) => {
    const currentTags = form.getValues("tags");

    const updatedTags = currentTags.includes(value)
      ? currentTags.filter((tag) => tag !== value)
      : [...currentTags, value];

    form.setValue("tags", updatedTags);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Create New Project</Button>
      </DialogTrigger>

      <DialogContent className="w-[500px]">

        {/* ✅ Required for Radix accessibility */}
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            Fill in the details below to create your project.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5"
          >

            {/* Project Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Project Name"
                      className="w-full py-5"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Project Description"
                      className="w-full py-5"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Category */}
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>

                      <SelectContent className="bg-[#030712] text-white border border-gray-700">
                        <SelectItem value="fullstack">
                          FullStack
                        </SelectItem>
                        <SelectItem value="frontend">
                          Frontend
                        </SelectItem>
                        <SelectItem value="backend">
                          Backend
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tags */}
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Select onValueChange={handleTagsChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Tags" />
                      </SelectTrigger>

                      <SelectContent className="bg-[#030712] text-white border border-gray-700">
                        {tags.map((item) => (
                          <SelectItem
                            key={item}
                            value={item}
                          >
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>

                  {/* Selected Tags */}
                  <div className="flex gap-1 flex-wrap mt-2">
                    {field.value.map((item, index) => (
                      <div
                        key={`${item}-${index}`}
                        onClick={() =>
                          handleTagsChange(item)
                        }
                        className="cursor-pointer flex rounded-full items-center border gap-2 px-4 py-1"
                      >
                        <span className="text-sm">
                          {item}
                        </span>
                        <Cross1Icon className="h-3 w-3" />
                      </div>
                    ))}
                  </div>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit */}
            <Button
              type="submit"
              className="mt-5 w-full"
            >
              Create Project
            </Button>

          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateProjectModal;