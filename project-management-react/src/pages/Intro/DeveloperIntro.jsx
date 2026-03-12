"use client"

import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail } from "lucide-react"

export default function DeveloperIntro() {
  const navigate = useNavigate()

  const skills = [
    { name: "Java" },
    { name: "Python" },
    { name: "C/C++" },
    { name: "Spring Boot" },
    { name: "React" },
    { name: "MySQL" },
    { name: "Hibernate" },
    { name: "REST APIs" },
    { name: "Tailwind CSS" },
    { name: "Maven" },
    { name: "Full Stack Development" },
    { name: "Cloud Computing" },
    { name: "AI/ML" },
    { name: "Cybersecurity Fundamentals" },
    { name: "Git and GitHub" },
    { name: "Linux" },
  ];
  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth font-sans">

      {/* Navbar */}
      {/* <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight text-primary">Gajanan M Gadakare</h1>
          <div className="space-x-6 hidden md:flex"> */}
            {/* <a href="#hero" className="hover:text-primary transition-colors">Home</a> */}
            {/* <a href="#about" className="hover:text-primary transition-colors">About</a> */}
            {/* <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#education" className="hover:text-primary transition-colors">Education</a>
            <a href="#project" className="hover:text-primary transition-colors">Project</a> */}
            {/* <a href="#contact" className="hover:text-primary transition-colors">Contact</a> */}
          {/* </div>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-32 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto px-6"
        >
          <img
            src="/public/gajanan.png"
            alt="Profile"
            className="w-48 h-48 mx-auto rounded-full object-cover shadow-2xl border-4 border-primary mb-6"
          />
          <h2 className="text-5xl font-extrabold mb-4 tracking-tight">Gajanan M Gadakare</h2>
          {/* <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed text-justify">
            Aspiring Full Stack Developer with a strong foundation in Java, Spring Boot, and modern web technologies. Passionate about building scalable, maintainable, and high-performance applications. Actively exploring AI/ML, cybersecurity, and emerging software development methodologies to innovate and contribute to intelligent, secure, and efficient solutions. Committed to continuous learning and integrating cutting-edge technologies to solve complex real-world problems and drive future-ready software innovations.
          </p> */}
          <div className="max-w-5xl mx-auto px-6 py-12">

  {/* About Me Section */}
  <section className="mb-16 text-center">
    {/* <h2 className="text-3xl font-bold mb-6">About Me</h2> */}
    <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-justify">
      Aspiring Full Stack Developer with a strong foundation in Java, Spring Boot, and modern web technologies.
      Passionate about building scalable, maintainable, and high-performance applications. Actively exploring
      AI/ML, cybersecurity, and emerging software development methodologies to innovate and contribute to
      intelligent, secure, and efficient solutions. Committed to continuous learning and integrating
      cutting-edge technologies to solve complex real-world problems and drive future-ready software innovations.
    </p>
  </section>

  {/* Project Section */}
  <section className="mb-16">
    <h2 className="text-3xl font-bold mb-6 text-center">Project Management System</h2>

    <p className="text-lg text-muted-foreground leading-relaxed mb-6 text-justify">
      The Project Management System was developed to provide a structured, efficient, and scalable
      solution for managing projects, tasks, and team collaboration. The core objective behind building
      this application was to strengthen expertise in Java, Spring Boot, and modern web technologies
      while addressing real-world challenges in project coordination and workflow optimization.
    </p>

    <p className="text-lg text-muted-foreground leading-relaxed mb-6 text-justify">
      The system enables effective task assignment, progress tracking, deadline management, and team
      communication within a centralized platform. It is designed using clean architecture principles,
      secure authentication mechanisms, and optimized backend processing to ensure performance,
      reliability, and maintainability. The architecture supports scalability, allowing it to evolve
      with increasing user demands and expanding organizational requirements.
    </p>

    {/* Key Features */}
    <div className="mb-12 text-left">
      <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
      <ul className="list-disc pl-6 text-muted-foreground space-y-3">
        <li>Task assignment and role-based access control</li>
        <li>Project progress tracking and milestone management</li>
        <li>Deadline and priority management</li>
        <li>Centralized team communication</li>
        <li>Secure authentication and authorization</li>
        <li>Scalable and maintainable backend architecture</li>
      </ul>
    </div>

    {/* Future Enhancements */}
    <div className="text-left">
      <h3 className="text-2xl font-semibold mb-4">Future Enhancements & AI Integration</h3>
      <ul className="list-disc pl-6 text-muted-foreground space-y-3">
        <li><strong>AI-driven task prioritization</strong> to rank tasks based on deadlines, dependencies, and workload.</li>
        <li><strong>Predictive analytics</strong> to forecast project delays and resource bottlenecks using historical data.</li>
        <li><strong>Smart resource allocation</strong> powered by machine learning to optimize productivity.</li>
        <li><strong>Intelligent chatbot assistant</strong> for instant project insights and workflow guidance.</li>
        <li><strong>Automated risk detection</strong> to proactively identify potential project challenges.</li>
        <li><strong>Enhanced security modules</strong> with advanced authentication and monitoring mechanisms.</li>
      </ul>
    </div>

    <p className="text-lg text-muted-foreground leading-relaxed mt-8 text-justify">
      By integrating AI and emerging technologies, this system is designed to evolve from a traditional
      project management tool into an intelligent decision-support platform. This reflects a commitment
      to innovation, continuous learning, and building scalable, secure, and impactful software solutions.
    </p>
  </section>

</div>
          {/* <Button size="lg" onClick={() => document.getElementById("project").scrollIntoView({ behavior: 'smooth' })}>
            View My Work
          </Button> */}
           <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="mx-auto"
              >
                Back To Main Page
              </Button>
        </motion.div>
      </section>

      {/* About Section */}
      {/* <section id="about" className="py-24 bg-muted/10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-semibold mb-6 text-center"
          >
            About Me
          </motion.h3>
          <p className="text-lg text-muted-foreground leading-relaxed mx-auto max-w-3xl text-justify">
            I specialize in backend development using Java, Spring Boot, and MySQL, complemented by modern frontend frameworks such as React and Tailwind CSS. I focus on building scalable, maintainable, and high-performance applications while exploring emerging domains like AI/ML, cybersecurity, cloud computing, and full-stack development. Passionate about leveraging cutting-edge technologies, I aim to deliver innovative, secure, and efficient software solutions that address complex real-world challenges.  </p>
        </div>
      </section> */}

      {/* Skills Section */}
      {/* <section id="skills" className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-semibold mb-12">Skills & Technologies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {skills.map(skill => (
              <Card key={skill.name} className="rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                <CardContent className={`p-6 flex items-center justify-center ${skill.color}`}>
                  <span className="text-lg font-medium">{skill.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Education Section */}
      {/* <section id="education" className="py-24 bg-muted/10">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-4xl font-semibold mb-12 text-center">Education</h3>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6"> */}
              {/* Degree & Duration */}
              {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h4 className="text-2xl font-bold">Bachelor of Computer Applications (BCA)</h4>
                <span className="text-sm text-muted-foreground mt-1 sm:mt-0">
                  Jul 2023 – Aug 2026
                </span>
              </div> */}

              {/* University & CGPA */}
              {/* <p className="text-muted-foreground mb-4">
                Manipal University Jaipur &nbsp; | &nbsp; <span className="font-medium">CGPA:</span> 9/10
              </p> */}

              {/* Description */}
              {/* <p className="text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed text-justify">
                Focused on software development, database systems, and full-stack application development. Gained practical experience in backend frameworks like Spring Boot, frontend development using React and Tailwind CSS, and worked on projects involving MySQL databases, REST APIs, and version control with Git. Additionally, explored AI/ML concepts, cybersecurity fundamentals, cloud computing, full-stack development, computer networking, and mobile application development, applying best practices in software engineering to deliver scalable, maintainable, and efficient solutions.        </p> */}

              {/* Technologies / Skills Learned */}
              {/* <div className="flex flex-wrap justify-center gap-3 mt-4">
          {[
            "Java", 
            "Spring Boot", 
            "React", 
            "MySQL", 
            "Hibernate", 
            "REST APIs", 
            "Tailwind CSS", 
            "Git", 
            "Maven", 
            "AI/ML Basics", 
            "Cybersecurity Fundamentals",
            "Cloud Computing",
            "Computer Networking",
            "Databases",
            "Mobile Application Development"

          ].map(skill => (
            <Badge key={skill} variant="secondary" className="px-3 py-1">
              {skill}
            </Badge>
          ))}
        </div> */}
            {/* </CardContent>
          </Card>
        </div>
      </section> */}

      {/* Project Section */}
      {/* <section id="project" className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-4xl font-semibold mb-12 text-center">Project</h3>
          <Card className="rounded-2xl shadow-2xl hover:shadow-3xl transition transform hover:-translate-y-1">
            <CardContent className="p-8 flex flex-col items-center"> */}
              {/* Project Image */}
              {/* <img
                src="/src/assets/project-image.png" // Replace with actual project image path
                alt="Project Management System"
                className="w-full max-w-3xl h-auto rounded-xl mb-6 shadow-lg"
              /> */}

              {/* Project Name */}
              {/* <h4 className="text-2xl font-bold mb-4 text-center">Fullstack Project Management System</h4> */}

              {/* Project Description */}
              {/* <p className="text-muted-foreground mb-6 max-w-3xl text-center leading-relaxed">
                A full-stack web application developed using React for the frontend, Spring Boot and Java for the backend, and MySQL for database management. The application integrates RESTful APIs and RazorPay for secure payment processing, and leverages Shadcn UI components and Bootstrap for a responsive and modern interface. Key features include authentication, role-based access control, task tracking, project assignment, and comprehensive reporting. Architected for scalability, maintainability, and high performance.        </p> */}

              {/* Back to Main Page Button */}
              {/* <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="mx-auto"
              >
                Back To Main Page
              </Button>
            </CardContent>
          </Card>
        </div>
      </section> */}

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-muted/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-semibold mb-10">My Profiles</h3>
          <div className="flex justify-center gap-6">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/gajanangadakare4/" target="_blank"><Github /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.linkedin.com/in/gajanan-gadakare/" target="_blank"><Linkedin /></a>
            </Button>
            {/* <Button variant="ghost" size="icon" asChild>
              <a href="mailto:gajanangadakare4@gmail.com"><Mail /></a>
            </Button> */}
          </div>
        </div>
      </section>

      {/* Back-to-Top Floating Button */}
      <Button
        onClick={() => document.getElementById("hero").scrollIntoView({ behavior: "smooth" })}
        variant="secondary"
        className="fixed bottom-6 right-6 shadow-xl hover:scale-105 transition-transform rounded-full"
      >
        ↑ Back To Top
      </Button>

    </div>
  )
}