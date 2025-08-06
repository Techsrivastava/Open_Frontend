

const images = [
  {
    url: "https://images.unsplash.com/photo-1530035415911-95194de4ebcc?q=80&w=2670&auto=format&fit=crop",
    rotation: "rotate-6",
  },
  {
    url: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?q=80&w=2672&auto=format&fit=crop",
    rotation: "-rotate-12",
  },
  {
    url: "https://images.unsplash.com/photo-1586996292898-71f4036c4e07?q=80&w=2670&auto=format&fit=crop",
    rotation: "rotate-6",
  },
  {
    url: "https://images.unsplash.com/photo-1522775417749-29284fb89f43?q=80&w=2574&auto=format&fit=crop",
    rotation: "-rotate-12",
  },
];

const Animation = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 bg-zinc-50 p-12">
      {images.map((image, index) => (
        <div key={index} className="relative overflow-hidden rounded-xl">
          <img
            src={image.url}
            className={`rounded-xl ${image.rotation} hover:rotate-0 transition-transform duration-500 hover:-translate-y-3 hover:scale-110 w-64 h-64 object-cover`}
            alt="Animated"
          />
        </div>
      ))}
    </div>
  );
};

export default Animation;
