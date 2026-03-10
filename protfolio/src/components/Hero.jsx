import hero from "../assets/akshay.png";
import resume from "../assets/Matre-Akshay-2003.pdf";

const Hero = () => {
  return (
    <section className="bg-black text-white py-20 px-6 flex flex-col md:flex-row justify-center items-center gap-12">

      <div className="max-w-xl">
        <h1 className="text-5xl font-bold leading-tight">
          Hello, I'm <span className="text-red-500">Akshay Matre</span>
        </h1>

        <p className="mt-4 text-gray-300 text-lg">
          A passionate Front-End Developer who creates clean, modern and responsive designs.
        </p>

        <a
          href={resume}
          download="Akshay_Matre_Resume.pdf"
        >
          <button className="mt-6 bg-red-500 px-6 py-3 rounded-lg text-white font-semibold hover:bg-red-600">
            Download Resume
          </button>
        </a>
      </div>

      {/* Profile image → Circle */}
     <div className="relative 
     w-72 h-72 md:w-80 md:h-80 
     rounded-full 
     border-4 border-red-500 
     flex items-center justify-center 
     bg-white shadow-xl overflow-hidden">

  <img
    src={hero}
    alt="profile"
    className="w-56 h-56 md:w-64 md:h-64 object-cover rounded-xl"
  />

</div>

    </section>
  );
};

export default Hero;
