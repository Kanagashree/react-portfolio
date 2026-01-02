import profile from "../assets/profile - Copy.jpeg";

function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner about">
        <img src={profile} alt="Kanagashree" />

        <div>
          <h2>Hi, I'm Kanagashree 👋</h2>
          <p>
            I am a 2nd year IT student focusing on web development and building responsive websites. 
    
          </p>
          <p>
            I work with HTML, CSS, JavaScript, Python, C, and C++.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
