import React from 'react';

const Gallery = () => {
  const examples = [
    { id: 1, title: "Sci-Fi Adventure", color: "from-purple-600 to-blue-600" },
    { id: 2, title: "Fantasy Quest", color: "from-pink-600 to-purple-600" },
    { id: 3, title: "Urban Story", color: "from-blue-600 to-cyan-600" },
    { id: 4, title: "Mystery Scene", color: "from-indigo-600 to-purple-600" },
    { id: 5, title: "Action Sequence", color: "from-red-600 to-orange-600" },
    { id: 6, title: "Drama Panel", color: "from-teal-600 to-blue-600" }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Example <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what creators are building with Raya & Nara AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {examples.map((example) => (
            <div
              key={example.id}
              className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${example.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-20 h-20 text-white/30 group-hover:text-white/50 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-lg">{example.title}</h3>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300">
            View More Examples
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
