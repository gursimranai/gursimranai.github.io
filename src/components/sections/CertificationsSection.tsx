
import './CertificationsSection.css';

function CertificationsSection() {
  return (
    <section className="section certifications-section" id="certifications">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">08 / CERTIFICATIONS</span>
          <h2>
            Learning backed by <span className="gradient-text">evidence.</span>
          </h2>
          <p>
            A record of completed courses, certifications and verifiable
            credentials as I continue developing my technical foundation.
          </p>
        </div>

        <div className="certifications-empty">
          <div className="certifications-empty-icon" aria-hidden="true">
            <span>✳</span>
          </div>

          <span className="certifications-overline">CREDENTIAL ARCHIVE</span>
          <h3>More knowledge. More proof.</h3>
          <p>
            Verified credentials will appear here with their issuing
            organisations, completion dates and verification links.
          </p>

          <div className="certifications-empty-status">
            <span />
            Certificate archive is being prepared
          </div>
        </div>

        <p className="certifications-note">
          Only completed and verifiable credentials will be listed. Ongoing
          courses and personal learning activities will be identified
          separately.
        </p>
      </div>
    </section>
  );
}

export default CertificationsSection;
