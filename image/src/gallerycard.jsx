import ImageCard from "./Imagecard";

function Gallery({ images }) {
  return (
    <div className="gallery-container">
      {images.map((item) => (
        <ImageCard
          key={item.id}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}

export default Gallery;