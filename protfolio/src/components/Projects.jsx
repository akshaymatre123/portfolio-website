import ProjectCard from "./ProjectCard";
// import p1 from "../assets/p1.png";
// import p2 from "../assets/p2.png";
// import p3 from "../assets/p3.png";
import p1 from "../assets/projects/project1.png";
import p2 from "../assets/projects/project2.png";
import p3 from "../assets/projects/project3.png";

const Projects = () => {
 const projects = [
    {
      title: "Project One",
      img: p1,
      github: "#",
      demo: "#",
    },
    {
      title: "Project Two",
      img: p2,
      github: "#",
      demo: "#",
    },
    {
      title: "Project Three",
      img: p3,
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="bg-black py-20 px-6">
      <div className="flex justify-center mb-10">
  <h1 className="text-4xl font-bold text-red-500 
                 border-4 border-red-500 px-6 py-2 
                 rounded-xl inline-block">
    Projects
  </h1>
</div>


      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
