"use client";

import { useState, useEffect } from "react";

const SERVICE_ID  = "service_i6hf2e9";
const TEMPLATE_ID = "template_fw0lojp";
const PUBLIC_KEY  = "V5-XRxqMU9rxvwQro";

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

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      window.emailjs.init(PUBLIC_KEY);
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
      setStatus({ type: "error", message: "Email service is still loading. Please try again." });
      return;
    }

    setLoading(true);
    try {
      const result = await ejs.send(
        SERVICE_ID,
        TEMPLATE_ID,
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

      console.log("EmailJS success:", result.text);
      setStatus({ type: "success", message: "Your message has been sent successfully. Thank you!" });
      setFormData({ name: "", email: "", subject: "", message: "" });

    } catch (err) {
      console.error("EmailJS error:", err?.status, err?.text);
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
