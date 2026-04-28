import "./Testimonial.css";
import avatar from "../assets/images/avatar.jpg";

export default function Testimonial() {
  return (
    <section className="testimonial-section">

      <h1 className="testimonial-heading">
        <span>Testimonial</span>
      </h1>

      <h2 className="testimonial-sub">
        What Our Students Say!
      </h2>

      <div className="testimonial-container">

        <div className="testimonial-card">
          <img src={avatar} alt="avatar" className="testimonial-avatar" />
          <p>
            "This platform helped me improve my German from A1 to B2 easily.
            The lessons are simple and very effective!"
          </p>
          <h4>- Anjali</h4>
        </div>

        <div className="testimonial-card">
          <img src={avatar} alt="avatar" className="testimonial-avatar" />
          <p>
            "The instructors are amazing and the course structure is very clear.
            Highly recommended for beginners."
          </p>
          <h4>- Rahul</h4>
        </div>

        <div className="testimonial-card">
          <img src={avatar} alt="avatar" className="testimonial-avatar" />
          <p>
            "I love the learning experience. Clean design and easy navigation!"
          </p>
          <h4>- Meera</h4>
        </div>

      </div>

    </section>
  );
}