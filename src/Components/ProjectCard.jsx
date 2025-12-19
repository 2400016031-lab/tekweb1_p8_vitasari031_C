export default function ProjectCard({ title, subtitle, desc, tech, image }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-amber-200 hover:border-amber-400 flex flex-col h-full">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold mb-1 text-amber-900">{title}</h3>
        <p className="text-sm text-amber-600 font-semibold mb-3">{subtitle}</p>
        <p className="text-amber-800 mb-4 flex-grow leading-relaxed">{desc}</p>
        
        {/* Tech Stack */}
        <div className="mt-auto">
          <p className="text-xs font-bold text-amber-700 mb-2">Tech Stack:</p>
          <div className="flex flex-wrap gap-2">
            {tech.map((item, index) => (
              <span 
                key={index}
                className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold border border-amber-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}