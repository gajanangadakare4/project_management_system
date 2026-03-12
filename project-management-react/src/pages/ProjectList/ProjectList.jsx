import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MagnifyingGlassIcon,
  MixerHorizontalIcon,
} from "@radix-ui/react-icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import ProjectCard from "../Project/ProjectCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/Redux/Project/Action";

const category = ["all", "fullstack", "frontend", "backend"];

export const tags = [
  "all",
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

const ProjectList = () => {
  const dispatch = useDispatch();
  const { project } = useSelector((store) => store);
  const { projects = [] } = project || {};

  // ✅ Local filter states
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");

  // ✅ Fetch projects only once
  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // ✅ Combined filtering logic
  const filteredProjects = projects.filter((item) => {
    const matchesKeyword =
      item?.name?.toLowerCase().includes(keyword.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      item?.category?.toLowerCase() === selectedCategory;

    const matchesTag =
      selectedTag === "all" ||
      item?.tags?.some(
        (tag) => tag?.toLowerCase() === selectedTag
      );

    return matchesKeyword && matchesCategory && matchesTag;
  });

  return (
    <div className="relative px-5 lg:px-0 lg:flex gap-5 justify-center py-5">

      {/* ================= FILTER SECTION ================= */}
      <section className="filterSection">
        <Card className="p-5 sticky top-10">
          <div className="flex justify-between lg:w-[20rem]">
            <p className="text-xl -tracking-wider">Filters</p>
            <Button variant="ghost" size="icon">
              <MixerHorizontalIcon />
            </Button>
          </div>

          <CardContent className="mt-5">
            <ScrollArea className="h-[70vh] pr-4">

              {/* CATEGORY FILTER */}
              <div className="space-y-4">
                <h1 className="pb-3 text-gray-400 border-b">
                  Category
                </h1>

                <RadioGroup
                  value={selectedCategory}
                  onValueChange={(value) =>
                    setSelectedCategory(value)
                  }
                  className="space-y-3 pt-5"
                >
                  {category.map((item) => (
                    <div
                      key={item}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem
                        value={item}
                        id={`cat-${item}`}
                      />
                      <Label htmlFor={`cat-${item}`}>
                        {item}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* TAG FILTER */}
              <div className="pt-9">
                <h1 className="pb-5 mb-4 text-gray-400 border-b">
                  Tag
                </h1>

                <RadioGroup
                  value={selectedTag}
                  onValueChange={(value) =>
                    setSelectedTag(value)
                  }
                  className="space-y-3 pt-5"
                >
                  {tags.map((item) => (
                    <div
                      key={item}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem
                        value={item}
                        id={`tag-${item}`}
                      />
                      <Label htmlFor={`tag-${item}`}>
                        {item}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

            </ScrollArea>
          </CardContent>
        </Card>
      </section>

      {/* ================= PROJECT LIST SECTION ================= */}
      <section className="projectListSection w-full lg:w-[48rem]">

        {/* SEARCH */}
        <div className="flex gap-2 items-center pb-5 justify-between">
          <div className="relative w-full">
            <Input
              value={keyword}
              onChange={(e) =>
                setKeyword(e.target.value)
              }
              placeholder="Search Projects"
              className="px-9"
            />
            <MagnifyingGlassIcon className="absolute top-3 left-4" />
          </div>
        </div>

        {/* PROJECT CARDS */}
        <div className="space-y-5 max-h-[74vh] overflow-y-auto">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
              />
            ))
          ) : (
            <p className="text-gray-500">
              No Projects Found
            </p>
          )}
        </div>

      </section>
    </div>
  );
};

export default ProjectList;