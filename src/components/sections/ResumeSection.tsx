
import './ResumeSection.css';

function ResumeSection() {
  return (
    <section className="section resume-section" id="resume">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">07 / RESUME</span>
          <h2>
            A clearer view of my <span className="gradient-text">journey.</span>
          </h2>
          <p>
            My academic background, technical interests and project experience
            are being brought together into a concise professional resume.
          </p>
        </div>

        <div className="resume-card">
          <div className="resume-card-icon" aria-hidden="true">
            <span>CV</span>
          </div>

          <div className="resume-card-content">
            <span className="resume-overline">PROFESSIONAL PROFILE</span>
            <h3>Gursimran Singh</h3>
            <p>
              Computer Science undergraduate focused on Artificial
              Intelligence and Machine Learning, with a growing portfolio of
              practical software and AI projects.
            </p>

            <div className="resume-highlights">
              <span>B.Tech CSE — AI &amp; ML</span>
              <span>Chitkara University</span>
              <span>Expected graduation: 2030</span>
            </div>

            <div className="resume-status">
              <span className="resume-status-dot" />
              Resume document is being prepared
            </div>
          </div>

          <div className="resume-card-decoration" aria-hidden="true">
            <span>AI</span>
            <span>ENGINEERING</span>
          </div>
        </div>

        <p className="resume-note">
          A downloadable PDF will be added here when the finalized resume is
          available. No placeholder download is provided.
        </p>
      </div>
    </section>
  );
}

export default ResumeSection;
