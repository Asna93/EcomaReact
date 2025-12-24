import { useState } from 'react';

function ContactUs() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Form validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert('Please fill in all fields');
            return;
        }
        
        setSubmitted(true);
        
        // Show success message
        setTimeout(() => {
            alert('✓ Thank you for contacting us! We will get back to you soon.');
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
            setSubmitted(false);
        }, 500);
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <div className="bg-primary text-white py-5">
                <div className="container text-center">
                    <h1 className="display-4 fw-bold mb-3" style={{ marginTop: "20px" }}>Contact Us</h1>
                    <p className="lead">We'd love to hear from you!</p>
                </div>
            </div>

            <div className="container my-5">
                <div className="row">
                    {/* Contact Form */}
                    <div className="col-md-6 mb-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body p-4">
                                <h4 className="card-title mb-4">
                                    <i className="bi bi-envelope"></i> Send Us a Message
                                </h4>
                                
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Full Name <span className="text-danger">*</span>
                                        </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Email Address <span className="text-danger">*</span>
                                        </label>
                                        <input 
                                            type="email" 
                                            className="form-control" 
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Subject <span className="text-danger">*</span>
                                        </label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="What is this regarding?"
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Message <span className="text-danger">*</span>
                                        </label>
                                        <textarea 
                                            className="form-control" 
                                            rows="5"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Type your message here..."
                                            required
                                        ></textarea>
                                    </div>

                                    <button 
                                        type="submit" 
                                        className="btn btn-primary w-100 btn-lg"
                                        disabled={submitted}
                                    >
                                        {submitted ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-send"></i> Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="col-md-6 mb-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body p-4">
                                <h4 className="card-title mb-4">
                                    <i className="bi bi-info-circle"></i> Contact Information
                                </h4>

                                <div className="mb-4">
                                    <div className="d-flex align-items-start mb-3">
                                        <div className="bg-danger text-white rounded-circle p-3 me-3">
                                            <i className="bi bi-geo-alt-fill fs-4"></i>
                                        </div>
                                        <div>
                                            <h5 className="mb-2">Address</h5>
                                            <p className="text-muted mb-0">
                                                123 E-Shop Street<br />
                                                Sharjah<br />
                                                
                                                UAE
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex align-items-start mb-3">
                                        <div className="bg-success text-white rounded-circle p-3 me-3">
                                            <i className="bi bi-telephone-fill fs-4"></i>
                                        </div>
                                        <div>
                                            <h5 className="mb-2">Phone</h5>
                                            <p className="text-muted mb-1">
                                                <strong>Customer Service:</strong> +971 123-45678
                                            </p>
                                            <p className="text-muted mb-1">
                                                <strong>Sales:</strong> +971 987-65431
                                            </p>
                                            <p className="text-muted mb-0">
                                                <small>Mon-Fri: 9:00 AM - 6:00 PM </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex align-items-start mb-3">
                                        <div className="bg-primary text-white rounded-circle p-3 me-3">
                                            <i className="bi bi-envelope-fill fs-4"></i>
                                        </div>
                                        <div>
                                            <h5 className="mb-2">Email</h5>
                                            <p className="text-muted mb-1">
                                                <strong>Support:</strong> support@eshop.com
                                            </p>
                                            <p className="text-muted mb-0">
                                                <strong>General:</strong> info@eshop.com
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex align-items-start">
                                        <div className="bg-warning text-white rounded-circle p-3 me-3">
                                            <i className="bi bi-share-fill fs-4"></i>
                                        </div>
                                        <div>
                                            <h5 className="mb-3">Follow Us</h5>
                                            <div className="d-flex gap-2">
                                                <a href="#" className="btn btn-outline-primary btn-sm">
                                                    <i className="bi bi-facebook"></i>
                                                </a>
                                                <a href="#" className="btn btn-outline-info btn-sm">
                                                    <i className="bi bi-twitter"></i>
                                                </a>
                                                <a href="#" className="btn btn-outline-danger btn-sm">
                                                    <i className="bi bi-instagram"></i>
                                                </a>
                                                <a href="#" className="btn btn-outline-dark btn-sm">
                                                    <i className="bi bi-linkedin"></i>
                                                </a>
                                                <a href="#" className="btn btn-outline-success btn-sm">
                                                    <i className="bi bi-whatsapp"></i>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Business Hours Card */}
                        <div className="card mt-4 bg-light border-0">
                            <div className="card-body">
                                <h5 className="card-title">
                                    <i className="bi bi-clock"></i> Business Hours
                                </h5>
                                <table className="table table-sm table-borderless mb-0">
                                    <tbody>
                                        <tr>
                                            <td><strong>Monday - Friday:</strong></td>
                                            <td className="text-end">9:00 AM - 6:00 PM</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Saturday:</strong></td>
                                            <td className="text-end">10:00 AM - 4:00 PM</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Sunday:</strong></td>
                                            <td className="text-end text-danger">Closed</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-5">
                    <h3 className="text-center mb-4">Frequently Asked Questions</h3>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <div className="card h-100">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        <i className="bi bi-question-circle text-primary"></i> How can I track my order?
                                    </h5>
                                    <p className="card-text text-muted">
                                        You can track your order using the tracking number sent to your email after purchase.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="card h-100">
                                <div className="card-body">
                                    <h5 className="card-title">
                                        <i className="bi bi-question-circle text-primary"></i> What is your return policy?
                                    </h5>
                                    <p className="card-text text-muted">
                                        We offer a 30-day return policy for most items. Items must be unused and in original packaging.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactUs;