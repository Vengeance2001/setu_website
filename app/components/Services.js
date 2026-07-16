"use client";

import { useState } from "react";
import services from "../../data/services.json"
import DocumentModal from "./DocumentModal";
export default function Services(){

    const [selectedService, setSelectedService] = useState(null);

    function handleMoreInfo(service){
        setSelectedService(service)
    }

    return(
        <section className="container py-5">
            <h2 className="text-center mb-5">Our Services</h2>

            <div className="row">
                {services.map((service) => (
                    <div className="col-md-4 mb-4" key={service.id}>
                         <div className="card h-100 shadow-sm">
                            <div className="card-body">
                                <h5>{service.name}</h5>
                                <p> 
                                     Apply for your {service.name.toLowerCase()} quickly and securely.
                                     NOTE: Need to add a button document required that opens new page with doc list.
                                 </p>
                                <button 
                                className="btn btn-primary" 
                                data-bs-toggle="modal" 
                                data-bs-target="#documentModal"
                                onClick={()=> handleMoreInfo(service)}>
                                    Documents Required
                                </button> 
                            </div>
                         </div>
                    </div>
                ))}

            </div>
            <DocumentModal service = {selectedService} />
        </section>
    );
}