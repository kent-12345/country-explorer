import { Link } from "react-router-dom";

function About() {
  return (
    <div className="page">
      <h2>About This Project</h2>
      <p>
        This website was built for the Web System &amp; Technology 2 Final Exam.
        It demonstrates React Router navigation, reusable components with props,
        useState, useEffect, conditional rendering, and REST API integration.
      </p>
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  );
}

export default About;