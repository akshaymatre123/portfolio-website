import SkillCard from "./SkillCard";
import html from "../assets/html.png";
import css from "../assets/css.png";
import js from "../assets/js.png";
import jquery from "../assets/jquery.png";
import react from "../assets/react.png";
import tailwind from "../assets/tailwind.png";
// import java from "../assets/java.png";

const Skills = () => {
  return (
    <section id="skills" className="bg-black py-20 px-6">
      <div className="flex justify-center mb-10">
  <h1 className="text-4xl font-bold text-red-500 
                 border-4 border-red-500 px-6 py-2 
                 rounded-xl inline-block">
    Skills
  </h1>
</div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <SkillCard img={html} title="HTML" />
        <SkillCard img={css} title="CSS" />
        <SkillCard img={js} title="JavaScript" />
        <SkillCard img={tailwind} title="Tailwind CSS" />
        <SkillCard img={jquery} title="jQuery" />
        <SkillCard img={react} title="React" />
        
        {/* <SkillCard img={java} title="Java" /> */}
      </div>
    </section>
  );
};

export default Skills;
