import React, { useState } from "react";
import { Card, Button } from "shadcn/ui";

const images = [
  "https://via.placeholder.com/400x200?text=Image+1",
  "https://via.placeholder.com/400x200?text=Image+2",
  "https://via.placeholder.com/400x200?text=Image+3",
];

const ImageSlideshow = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <Card className="p-4 space-y-2 shadow-lg text-center">
      <img src={images[index]} alt={`Slide ${index}`} className="mx-auto"/>
      <div className="flex justify-between mt-2">
        <Button onClick={prev}>Previous</Button>
        <Button onClick={next}>Next</Button>
      </div>
    </Card>
  );
};

export default ImageSlideshow;
