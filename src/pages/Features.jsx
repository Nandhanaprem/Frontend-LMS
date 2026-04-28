import "./Features.css";

export default function Features() {
  const features = [
    {
      title: "Courses",
      description: "Explore A1 to C2 level German courses with structured lessons.",
     
    },
    {
      title: "Instructors",
      description: "Learn from certified and experienced German trainers.",
      
    },
    {
      title: "Projects",
      description: "Practice with real-world assignments and case studies.",
     
    },
    {
      title: "Library",
      description: "Access notes, PDFs, and learning materials anytime.",
     
    },
  ];

  return (
    <section className="features">
     
      <div className="features-container">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
           
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}