import { useState, MouseEvent } from "react";
import { Eye, X, ArrowLeft, ArrowRight } from "lucide-react";
import { SchoolConfig, GALLERY_ITEMS, GalleryItem } from "../types";

interface GalleryProps {
  config: SchoolConfig;
}

export default function Gallery({ config }: GalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "campus", label: "Campus & Library" },
    { id: "academics", label: "Academics & Labs" },
    { id: "sports", label: "Sports Events" },
    { id: "activities", label: "Cultural Activities" }
  ];

  // Map system category string to readable captions matching request
  const getDisplayCaption = (item: GalleryItem) => {
    switch (item.id) {
      case "g1": return "Sports Day Sprint";
      case "g2": return "Science Lab Practical";
      case "g3": return "Modern Library";
      case "g4": return "Annual Function";
      case "g5": return "Computer Lab";
      case "g6": return "Morning Assembly";
      default: return item.title;
    }
  };

  const filteredItems = selectedCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handlePrevImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIdx = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIdx);
  };

  const handleNextImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIdx = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIdx);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Life At Our School
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            Campus Gallery & Events
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            Explore glimpses of student achievements, interactive laboratory sessions, cultural events, and vibrant athletic programs.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              id={`gallery-filter-${cat.id}`}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                selectedCategory === cat.id
                  ? "text-white shadow-md"
                  : "bg-slate-50 text-gray-600 hover:bg-slate-100 hover:text-gray-950 border-gray-100"
              }`}
              style={selectedCategory === cat.id ? { backgroundColor: config.primaryColor, borderColor: config.primaryColor } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Modern Interactive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              id={`gallery-item-${item.id}`}
              className="relative rounded-2xl overflow-hidden shadow-sm group cursor-pointer aspect-[4/3] bg-gray-100 border border-gray-100"
            >
              <img
                src={item.imageUrl}
                alt={getDisplayCaption(item)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <div className="self-end p-2 bg-white/10 rounded-xl backdrop-blur-sm text-white">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="text-left text-white translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold font-display mt-0.5">
                    {getDisplayCaption(item)}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div 
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm transition-all duration-300"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Image */}
            <button
              onClick={handlePrevImage}
              className="absolute left-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Current Image Containment */}
            <div className="max-w-4xl max-h-[75vh] flex flex-col items-center gap-4 text-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={getDisplayCaption(filteredItems[lightboxIndex])}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="text-white">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="text-lg font-bold font-display mt-1">
                  {getDisplayCaption(filteredItems[lightboxIndex])}
                </h3>
              </div>
            </div>

            {/* Next Image */}
            <button
              onClick={handleNextImage}
              className="absolute right-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
