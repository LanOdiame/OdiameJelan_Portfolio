export default function Contact() {
  return (
    <section id="contact" className="fade-in">
      <h2>Contact Me</h2>
      <form action="mailto:jelanodiame@gmail.com" method="post" encType="text/plain">
        <input type="text" name="name" placeholder="Enter your name" required />
        <input type="email" name="email" placeholder="Enter your email" required />
        <textarea name="message" placeholder="Write your message..." required></textarea>
        <button type="submit" className="btn">Send</button>
      </form>

      <div className="contact-info">
        <p><strong>Email:</strong> <a href="mailto:jelanodiame@email.com">jelanodiame@email.com</a></p>
        <p><strong>Phone:</strong> +63 9XX XXX XXXX</p>
        <p>
          <strong>Links:</strong>
          <a href="https://github.com/jelanodiame" target="_blank">GitHub</a> |
          <a href="https://linkedin.com/in/jelanodiame" target="_blank">LinkedIn</a> |
          <a href="https://facebook.com/jelanodiame" target="_blank">Facebook</a>
        </p>
      </div>
    </section>
  )
}
