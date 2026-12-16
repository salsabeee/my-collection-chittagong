export default function About() {
  return (
    <section className="about-page">
      <div className="page-heading">
        <span className="eyebrow">A LITTLE ABOUT THIS PROJECT</span>
        <h1>About me<span className="brand-dot">.</span></h1>
        <p>A student project made with React.</p>
      </div>
      <div className="about-card">
        <div className="about-symbol">MC<span>.</span></div>
        <div>
          <span className="eyebrow">STUDENT INFORMATION</span>
          <h2>Salsabil Rahaman</h2>
          <p><strong>Student ID:</strong> C253226</p>
          <p><strong>Course:</strong> CSE-2340 · Software Development 1</p>
          <p><strong>Topic:</strong> Places in Chittagong</p>
          <div className="detail-divider" />
          <h3>Why I chose this topic</h3>
          <p>I chose this topic because Chittagong has many interesting places, and I wanted to create a simple collection where people can explore some of them.</p>
        </div>
      </div>
    </section>
  );
}
