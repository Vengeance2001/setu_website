export default function DocumentModal({service}) {
    return (
        <div
            className="modal fade"
            id="documentModal"
            tabIndex="-1"
            aria-hidden="true"
        >
            <div className="modal-dialog">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5 className="modal-title">
                            Documents Required for {service?.name}
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                        ></button>
                    </div>

                    <div className="modal-body">
                        <ul>
                            <li>Aadhaar Card</li>
                            <li>Birth Certificate</li>
                            <li>Passport Size Photo</li>
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    );
}