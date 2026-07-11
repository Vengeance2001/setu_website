export default function Hero() {
    return (
        <section className="container py-5">
            <div className="row align-items-center">
                <div className="col-md-6">
                    <h1>Government Services made Easy</h1>

                    <p className="mt-3">
                        Apply for certificates, licenses and official documents
                        quickly and securely.
                    </p>

                    <button className="btn btn-primary me-3">Getting Started</button>
                    <button className="btn btn-outline-secondary">Learn More</button>

                    <div className="col-md-6 text-center">
                        <img src="/images/hero.png" alt="Hero" className="img-fluid" />
                    </div>
                    
                </div>
            </div>
        </section>
    )
}