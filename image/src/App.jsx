
import React from "react";
import Gallery from "./gallerycard";
import "./App.css";

function App() {

  const images = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
      title: "Beautiful Nature",
      description: "Explore the beauty of nature and mountains."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
      title: "Ocean View",
      description: "Enjoy the peaceful blue ocean and waves."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
      title: "Mountain Escape",
      description: "Discover beautiful mountain landscapes."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
      title: "Green Forest",
      description: "Experience the calmness of green forests."
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
      title: "Beach Paradise",
      description: "Relax and enjoy a beautiful beach."
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
      title: "Snowy Mountains",
      description: "Witness the beauty of snowy mountains."
    }
  ];

  return (
    <>
      <div className="app">
        <h1>My Image Gallery</h1>
        <p className="subtitle">
          Explore beautiful moments around the world
        </p>

        <Gallery images={images} />
      </div>
    </>
  );
}

export default App;
