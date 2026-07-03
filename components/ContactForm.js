"use client";

import { useState, useEffect } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus]   = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [ejs, setEjs]         = useState(null);

  // Load EmailJS from CDN on mount — avoids any build-time bundling issues
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      window.emailjs.init("V5-XRxqMU9rxvwQro");
      setEjs(window.emailjs);
    };
    document.head.appendChild(script);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!ejs) {
      setStatus({ type: "error", message: "Email service is still loading. Please try again in a moment." });
      return;
    }

    setLoading(true);
    try {
      // Use the service that passed the Test It check
      const result = await ejs.send(
        "service_i6hf2e9",
        "template_uegcvlo",
        {
          name:      formData.name,
          email:     formData.email,
          subject:   formData.subject,
          message:   formData.message,
          title:     formData.subject,
          time:      new Date().toLocaleString(),
          reply_to:  formData.email,
          from_name: formData.name,
        }
      );

      console.log("Success:", result.text);
      setStatus({ type: "success", message: "Your message has been sent successfully. Thank you!" });
      setFormData({ name: "", email: "", subject: "", message: "" });

    } catch (err) {
      console.error("Error:", err?.status, err?.text);

      // If service_i6hf2e9 still fails, automatically retry with the other known service
      if (err?.status === 400 && err?.text?.includes("service ID not found")) {
        try {
          const result2 = await ejs.send(
            "service_npvvn36",
            "template_uegcvlo",
            {
              name:      formData.name,
              email:     formData.email,
              subject:   formData.subject,
              message:   formData.message,
              title:     formData.subject,
              time:      new Date().toLocaleString(),
              reply_to:  formData.email,
              from_name: formData.name,
            }
          );
          console.log("Retry success:", result2.text);
          setStatus({ type: "success", message: "Your message has been sent successfully. Thank you!" });
          setFormData({ name: "", email: "", subject: "", message: "" });
          setLoading(false);
          return;
        } catch (err2) {
          console.error("Retry error:", err2?.status, err2?.text);
        }
      }

      setStatus({
        type: "error",
        message: `(${err?.status}) ${err?.text || "Failed to send"}. Please email me at tegiesolomonadugna5@gmail.com`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="php-email-form">
      <form onSubmit={handleSubmit}>
        <div className="row gy-4">
          <div className="col-md-6">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-12">
            <input
              type="text"
              name="subject"
              className="form-control"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-12">
            <textarea
              name="message"
              className="form-control"
              rows="6"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-12 text-center">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !ejs}
            >
              {loading ? "Sending…" : !ejs ? "Loading…" : "Send Message"}
            </button>
          </div>
          {status.message && (
            <div className={`col-md-12 mt-3 ${status.type === "success" ? "text-success" : "text-danger"}`}>
              {status.message}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
