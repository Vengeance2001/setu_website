export default function Features(){
    const services = [
        "Birth Certificate",
        "Income Certificate",
        "Caste Certificate",
        "Cast Validity",
        "Driving License",
        "Passport Services",
        "PAN Card",
    ];

    return(
        <section className="container py-5">
            <h2 className="text-center mb-5">Our Services</h2>

            <div className="row">
                {services.map((service, index) => (
                    <div className="col-md-4 mb-4" key={index}>
                         <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5>{service}</h5>
                                <p>
                                     Apply for your {service.toLowerCase()} quickly and securely.
                                     NOTE: Need to add a button document required that opens new page with doc list.
                                 </p>
                            </div>
                         </div>
                    </div>
                ))}

            </div>
        </section>
    );
}