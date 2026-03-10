const SkillCard = ({ img, title }) => {
  return (
    <div className="bg-black border border-gray-600 rounded-xl shadow-[0_0_25px_rgba(255,255,255,0.2)] 
                    w-full max-w-sm mx-auto p-6">

      <img src={img} alt={title} className="w-40 h-40 object-contain mx-auto" />

      <h2 className="text-center text-white text-3xl font-bold mt-4">{title}</h2>
    </div>
  );
};

export default SkillCard;
