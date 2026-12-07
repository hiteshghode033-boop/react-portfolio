
function About() {
  return (
    <section className="about-section" id="home">
      <div className="about-content">
        <div className="about-text">
          <h2>
            About <span>Me</span>
          </h2>

          <h3>Hello, I'm Hitesh Ghode</h3>

          <p>
            I am from Nagpur, Maharashtra. I have completed
            my Bachelor's degree in Mechanical Engineering
            and I am currently pursuing M.Tech in CAD/CAM.
          </p>

          <p>
            I have 4 years of experience in the mechanical
            industry. Currently, I am learning Full Stack
            Development and improving my skills in web
            development.
          </p>

          <p>
            My goal is to become a skilled Full Stack Developer.
          </p>
        </div>

        <div className="about-image">
          <img
            src="/images/hitesh-profile.jpg"
            alt="Hitesh Ghode Profile"
            className="profile-image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
