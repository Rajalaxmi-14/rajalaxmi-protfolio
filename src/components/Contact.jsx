const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>
        <span className="gradient-text">Contact Me</span>
      </h2>

      <p>
        Email:{" "}
        <a href="rajalaxmi@example.com">
          rajalaxmi@example.com
        </a>
      </p>

      <p>
        Phone:{" "}
        <a href="tel:+919999999999">
          +91 99999 99999
        </a>
      </p>

      <p>
        GitHub:{" "}
        <a
          href="https://github.com/yourgithub"
          target="_blank"
         
        >
          yourgithub
        </a>
      </p>
    </section>
  );
};

export default Contact;
