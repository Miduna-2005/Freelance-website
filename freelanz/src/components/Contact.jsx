import React from "react";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted"); // Replace with API call or form handling logic
  };

  return (
    <section className="container mt-5">
      <h2>Contact Us</h2>
      <p>Reach out to us!</p>
      <form className="mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <input type="text" name="name" className="form-control" placeholder="Your Name" required />
        </div>
        <div className="mb-3">
          <input type="email" name="email" className="form-control" placeholder="Your Email" required />
        </div>
        <div className="mb-3">
          <textarea name="message" className="form-control" placeholder="Message" required></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Send</button>
      </form>
    </section>
  );
};

export default Contact;