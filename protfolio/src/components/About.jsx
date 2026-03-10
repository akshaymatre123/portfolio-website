import about from "../assets/about.png";

const About = () => {
  return (
    <section id="about" className="bg-black py-20 px-6">
     <div className="flex justify-center mb-10">
  <h1 className="text-4xl font-bold text-red-500 
                 border-4 border-red-500 px-6 py-2 
                 rounded-xl inline-block">
    About Me
  </h1>
</div>

      <div className="bg-white rounded-3xl shadow-xl max-w-4xl mx-auto p-10 
                flex flex-col md:flex-row gap-10 border-4 border-red-500">
        
  <img src={about} alt="" className="w-72 rounded-2xl" />

  <div>
    <h2 className="text-3xl font-bold mb-4">Who I Am</h2>
    <p className="text-gray-700 text-lg">
      I'm a front-end developer with experience in React, Tailwind and modern UI/UX.
      I love creating visually appealing and highly functional interfaces.
    </p>
  </div>

</div>

    </section>
  );
};

export default About;
