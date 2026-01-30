import aboutimage from "../assets/about.jpg";

function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <img src={aboutimage} alt="About" className="about-img" />
      <div className = "about-text">
      <p>
        This is the About page of our React application with navigation
        routing.
      </p>

      <p>
        This project is developed using React and React Router. It demonstrates
        smooth navigation between multiple pages without reloading the browser.
      </p>
       

      <p>
        The application follows Single Page Application (SPA) architecture.
      </p>
       </div>
    </div>
  );
}

export default About;
