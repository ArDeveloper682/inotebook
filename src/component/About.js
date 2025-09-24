import React from 'react'


export default function About() {
  return (
    <div className="container py-5">
      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold">About iNotebook</h1>
        <p className="lead text-muted">
          iNotebook is a simple note-taking app built with React and the MERN stack.
        </p>
      </div>

      {/* Features Section */}
      <div className="row text-center mb-5">
        <div className="col-md-4 my-2">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="fw-semibold">Fast Editor</h5>
            <p className="text-muted">
              A distraction-free editor for quick and easy note-taking.
            </p>
          </div>
        </div>
        <div className="col-md-4 my-2">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="fw-semibold">Organize with Tags</h5>
            <p className="text-muted">
              Add tags to notes and filter them by topics for easy search.
            </p>
          </div>
        </div>
        <div className="col-md-4 my-2">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="fw-semibold">Secure</h5>
            <p className="text-muted">
              Authentication and backend validation keep your notes safe.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="card shadow-sm p-4 mb-5">
        <h4 className="fw-bold mb-3">Our Team</h4>
        <p className="text-muted mb-1">
          <strong>Lead:</strong> Ataur Rahman — Product & Frontend
        </p>
        <p className="text-muted mb-1">
          <strong>Backend:</strong> MERN Stack
        </p>
        <p className="text-muted">
          <strong>Email:</strong> support@inotebook.example
        </p>
      </div>

      {/* Contact Form */}
      <div className="card shadow-sm p-4 mb-5">
        <h4 className="fw-bold mb-3">Contact Us</h4>
        <form>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Your Name"
              />
            </div>
            <div className="col-md-6">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
              />
            </div>
            <div className="col-12">
              <input
                type="text"
                className="form-control"
                placeholder="Subject"
              />
            </div>
            <div className="col-12">
              <textarea
                className="form-control"
                rows="4"
                placeholder="Message..."
              ></textarea>
            </div>
            <div className="col-12 text-end">
              <button type="button" className="btn btn-primary px-4">
                Send Message
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Footer */}
      <p className="text-center text-muted">
        © {new Date().getFullYear()} iNotebook — Simple notes for busy minds.
      </p>
    </div>
  );
}