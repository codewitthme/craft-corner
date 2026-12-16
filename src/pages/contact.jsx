
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [referenceImage, setReferenceImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const category = formData.get("category");
    const occasion = formData.get("occasion");
    const budget = formData.get("budget");
    const color = formData.get("color");
    const details = formData.get("details");

    const message = `
Hello craft.corner.08! 🤎

I want to place a customized order.

Name: ${name}
Email: ${email}
Product Category: ${category}
Occasion: ${occasion || "Not specified"}
Budget: ${budget || "Not specified"}
Preferred Color: ${color || "Not specified"}

Customization Details:
${details}

Reference Image: ${
      referenceImage ? referenceImage.name : "Not uploaded"
    }

Please share the details. Thank you!
`;

    const phoneNumber = "918009084378";

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .contact-page {
          min-height: 100vh;
          padding: 60px 7%;
          background: #f7f5ef;
          color: #354536;
          font-family: Arial, sans-serif;
        }

        .contact-hero {
          text-align: center;
          margin-bottom: 42px;
        }

        .contact-tag {
          display: inline-block;
          color: #8b9b81;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .contact-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 500;
          color: #354536;
          margin: 0;
        }

        .contact-hero p {
          color: #85877c;
          font-size: 14px;
          line-height: 1.8;
          margin: 14px auto 0;
          max-width: 520px;
        }

        .contact-line {
          width: 55px;
          height: 2px;
          background: #9aaa8d;
          margin: 20px auto 0;
        }

        .contact-layout {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.8fr 1.5fr;
          gap: 28px;
          align-items: start;
        }

        .contact-info {
          background: #526b55;
          border-radius: 16px;
          padding: 28px 25px;
          color: white;
          min-height: auto;
          box-shadow: 0 8px 25px rgba(53,69,54,0.08);
        }

        .contact-info h2 {
          font-family: Georgia, serif;
          font-size: 27px;
          font-weight: 400;
          line-height: 1.4;
          margin: 0;
          color: #fff;
        }

        .contact-form-card {
          background: #fffefa;
          padding: 35px;
          border-radius: 16px;
          box-shadow: 0 8px 35px rgba(53,69,54,0.06);
          border: 1px solid #eeece3;
        }

        .form-heading {
          margin-bottom: 25px;
          padding-bottom: 17px;
          border-bottom: 1px solid #e9e9df;
        }

        .form-heading h2 {
          font-family: Georgia, serif;
          font-size: 26px;
          font-weight: 500;
          margin: 0 0 8px;
          color: #354536;
        }

        .form-heading p {
          font-size: 13px;
          color: #8a8b80;
          margin: 0;
          line-height: 1.6;
        }

        .contact-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px 20px;
        }

        .contact-field {
          margin-bottom: 5px;
          min-width: 0;
        }

        .contact-field.full {
          grid-column: 1 / -1;
        }

        .contact-field label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: #475b47;
          margin-bottom: 9px;
        }

        .contact-field input,
        .contact-field select,
        .contact-field textarea {
          width: 100%;
          min-width: 0;
          padding: 13px 14px;
          border: 1px solid #dfe3d8;
          border-radius: 8px;
          background: #fff;
          color: #354536;
          font-size: 13px;
          font-family: Arial, sans-serif;
          outline: none;
          transition: 0.25s ease;
        }

        .contact-field input:focus,
        .contact-field select:focus,
        .contact-field textarea:focus {
          border-color: #82977e;
          box-shadow: 0 0 0 3px rgba(130,151,126,0.12);
        }

        .contact-field textarea {
          min-height: 115px;
          resize: vertical;
        }

        .contact-field input[type="file"] {
          background: #f8f8f2;
          cursor: pointer;
        }

        .file-note {
          font-size: 11px;
          color: #71856d;
          margin-top: 8px;
          overflow-wrap: anywhere;
        }

        .whatsapp-button {
          width: 100%;
          padding: 15px;
          margin-top: 22px;
          border: none;
          border-radius: 8px;
          background: #526b55;
          color: white;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .whatsapp-button:hover {
          background: #354d38;
          transform: translateY(-2px);
          box-shadow: 0 7px 18px rgba(53,77,56,0.15);
        }

        .contact-bottom {
          text-align: center;
          margin-top: 32px;
          color: #85877c;
          font-size: 13px;
        }

        .contact-bottom p {
          margin-bottom: 8px;
        }

        .contact-bottom a {
          display: inline-block;
          color: #526b55;
          text-decoration: none;
          font-weight: 600;
        }

        .contact-bottom a:hover {
          text-decoration: underline;
        }

        @media (max-width: 850px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }

          .contact-info {
            padding: 23px 25px;
          }
        }

        @media (max-width: 550px) {
          .contact-page {
            padding: 38px 5%;
          }

          .contact-hero {
            margin-bottom: 30px;
          }

          .contact-hero h1 {
            font-size: 30px;
          }

          .contact-hero p {
            font-size: 12px;
          }

          .contact-layout {
            gap: 18px;
          }

          .contact-info {
            padding: 20px;
            border-radius: 12px;
          }

          .contact-info h2 {
            font-size: 23px;
          }

          .contact-form-card {
            padding: 23px 17px;
            border-radius: 12px;
          }

          .contact-form-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .contact-field.full {
            grid-column: auto;
          }

          .form-heading h2 {
            font-size: 22px;
          }

          .form-heading p {
            font-size: 11px;
          }

          .contact-field input,
          .contact-field select,
          .contact-field textarea {
            font-size: 12px;
            padding: 12px;
          }

          .whatsapp-button {
            padding: 14px 10px;
            font-size: 12px;
          }

          .contact-bottom {
            font-size: 11px;
          }
        }
      `}</style>

      <div className="contact-page">

        <div className="contact-hero">
          <span className="contact-tag">
            We'd Love To Hear From You
          </span>

          <h1>Let's Create Something Special</h1>

          <p>
            Have a creative idea in mind? Tell us what you imagine.
            We'll turn your little ideas into something beautiful. 🤎
          </p>

          <div className="contact-line"></div>
        </div>

        <div className="contact-layout">

          <div className="contact-info">
            <h2>Contact Information</h2>
          </div>

          <div className="contact-form-card">

            <div className="form-heading">
              <h2>Custom Order Request</h2>
              <p>
                Fill in the details below to share your idea with us.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-form-grid">

                <div className="contact-field">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>Product Category *</label>
                  <select name="category" required defaultValue="">
                    <option value="" disabled>Select a category</option>
                    <option>Flower Bouquet</option>
                    <option>Handmade Earrings</option>
                    <option>Resin Art</option>
                    <option>Customized Keychains</option>
                    <option>Other Custom Product</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Occasion</label>
                  <select name="occasion" defaultValue="">
                    <option value="">Select an occasion</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Wedding</option>
                    <option>Festive Gift</option>
                    <option>Just Because</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Your Budget</label>
                  <select name="budget" defaultValue="">
                    <option value="">Select your budget</option>
                    <option>Below ₹300</option>
                    <option>₹300 - ₹500</option>
                    <option>₹500 - ₹1000</option>
                    <option>₹1000 - ₹2000</option>
                    <option>Above ₹2000</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Preferred Color</label>
                  <input
                    type="text"
                    name="color"
                    placeholder="e.g. Beige, Sage Green, Pink"
                  />
                </div>

                <div className="contact-field full">
                  <label>Customization Details *</label>
                  <textarea
                    name="details"
                    placeholder="Describe your idea, design, size or any special requirements..."
                    required
                  />
                </div>

                <div className="contact-field full">
                  <label>Upload Reference Image (Optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setReferenceImage(e.target.files[0] || null)
                    }
                  />

                  {referenceImage && (
                    <p className="file-note">
                      ✓ Selected: {referenceImage.name}
                    </p>
                  )}
                </div>

              </div>

              <button type="submit" className="whatsapp-button">
                Send Order Request on WhatsApp →
              </button>
            </form>
          </div>
        </div>

        <div className="contact-bottom">
          <p>Thank you for supporting handmade creations! 🤎</p>
          <Link to="/">← Back to Home</Link>
        </div>

      </div>
    </>
  );
}

export default Contact;
