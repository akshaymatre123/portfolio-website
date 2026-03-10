const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
    <img
  src={project.img}
  alt={project.title}
  className="rounded-lg w-full h-80 object-cover object-top"
/>



      <h2 className="text-xl font-bold mt-4">{project.title}</h2>

      <div className="flex justify-center gap-4 mt-5">
        <a
          href={project.github}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
         View On GitHub
        </a>
        <a
          href={project.demo}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
