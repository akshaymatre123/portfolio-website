import { Linkedin, Github, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="bg-black py-20 px-6 text-center text-white">
      
      {/* Heading */}
      <div className="flex justify-center mb-10">
        <h1 className="text-4xl font-bold text-red-500 
                       border-4 border-red-500 px-6 py-2 
                       rounded-xl inline-block">
          Contact Me
        </h1>
      </div>

      {/* Email */}
      <p className="text-gray-300 text-lg mb-4">
        Email: 
        <a 
          href="mailto:akshaymatre866@gmail.com" 
          className="text-red-500 hover:underline ml-2"
        >
          akshaymatre866@gmail.com
        </a>
      </p>

      {/* Social Icons + Text */}
      <div className="flex justify-center gap-8 mt-6 text-lg">

        {/* LinkedIn */}
        <a
          href="https://linkedin.com/in/Akshay-Matre"
          target="_blank"
          className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition"
        >
          <Linkedin size={24} />
          <span>LinkedIn |</span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/akshaymatre123"
          target="_blank"
          className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition"
        >
          <Github size={24} />
          <span>GitHub |</span>
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/akshay.matre.146"
          target="_blank"
          className="flex items-center gap-2 text-gray-300 hover:text-pink-500 transition"
        >
          <Instagram size={24} />
          <span>Instagram</span>
        </a>

      </div>

    </section>
  );
};

export default Contact;
