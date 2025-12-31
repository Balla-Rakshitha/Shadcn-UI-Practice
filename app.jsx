import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="space-y-8 p-8">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  );
}

export default App;
