export default function Contact() {
  return (
    <main className="contact">
      <h1>Contact</h1>
      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Your email" />
        </div>
        <div className="form-group">
          <label htmlFor="comment">Comment</label>
          <textarea id="comment" name="comment" rows="6" placeholder="Your message" />
        </div>
        <button type="submit" className="submit-btn">
          Send Message
        </button>
      </form>
    </main>
  );
}
