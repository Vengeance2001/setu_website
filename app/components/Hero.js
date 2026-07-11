import "./Hero.css";

export default function Hero() {
    return (
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
  
            {/* Left Side */}
            <div className="col-lg-6">
  
              <h1 className="display-1 fw-bold lh-1">
                Government
                <br />
                Services,
                <br />
                <span className="text-primary">Simplified.</span>
              </h1>
  
              <p className="lead text-secondary mt-4 mb-5">
                Apply for official documents and certificates online.
                Fast, secure and hassle-free.
              </p>
  
              <div className="d-flex gap-3 mb-5">
                <button className="btn btn-primary btn-lg px-5 py-3">
                  Explore Services
                </button>
  
                <button className="btn btn-outline-primary btn-lg px-5 py-3">
                  Track Application
                </button>
              </div>
  
              <div className="row g-4">
  
                <div className="col-4">
                  <h5>🔒 Secure</h5>
                  <p className="text-secondary small">
                    100% Secure and Reliable
                  </p>
                </div>
  
                <div className="col-4">
                  <h5>⚡ Fast</h5>
                  <p className="text-secondary small">
                    Quick Processing
                  </p>
                </div>
  
                <div className="col-4">
                  <h5>😊 Easy</h5>
                  <p className="text-secondary small">
                    Simple Online Process
                  </p>
                </div>
  
              </div>
  
            </div>
  
            {/* Right Side */}
  
            <div className="col-lg-6 text-center">
              <img
                src="/images/hero.png"
                alt="Government Building"
                className="img-fluid hero-image"
              />
            </div>
  
          </div>
        </div>
      </section>
    );
  }