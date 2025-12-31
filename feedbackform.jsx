import React, { useState } from "react";
import { Card } from "shadcn/ui";

const FeedbackForm = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedbacks([...feedbacks, form]);
    setForm({ name: "", email: "", feedback: "" });
  };

  return (
    <Card className="p-6 space-y-4 shadow-lg">
      <h2 className="text-xl font-bold">Feedback Form</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="feedback"
          placeholder="Your feedback"
          value={form.feedback}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
          required
        />
        <button type="submit" className="btn btn-primary w-full">Submit</button>
      </form>

      <div className="space-y-2">
        <h3 className="font-semibold">Submitted Feedbacks:</h3>
        {feedbacks.map((f, idx) => (
          <Card key={idx} className="p-2 shadow">
            <strong>{f.name}</strong> ({f.email}): {f.feedback}
          </Card>
        ))}
      </div>
    </Card>
  );
};

export default FeedbackForm;
