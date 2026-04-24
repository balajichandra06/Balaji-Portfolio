import React from "react";

function Resume() {
  return (
    <section id="resume" className="section">
      <h1>Resume</h1>
      <p>You can view or download my resume below.</p>

      <div style={{ marginTop: "20px" }}>
        {/* View Resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          View Resume
        </a>

        {/* Download Resume */}
        <a
          href="/Chandra_Balaji_Resume_Frontend.pdf"
          download
          className="btn"
          style={{ marginLeft: "15px" }}
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Resume;