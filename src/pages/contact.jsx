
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
      "_blank"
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
          padding: 65px 7%;
          background: #f7f5ef;
          color: #354536;
          font-family: Arial, sans-serif;
        }

        .contact-hero {
          text-align: center;
          margin-bottom: 45px;
        }

        .contact-tag {
          display: inline-block;
          color: #8b9b81;
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 14px;
        }

        .contact-hero h1 {
          font-family: Georgia, serif;
          font-size: 43px;
          font-weight: 500;
          color: #354536;
          margin: 0;
        }

        .contact-hero p {
          color: #85877c;
          font-size: 15px;
          line-height: 1.8;
          margin: 15px auto 0;
          max-width: 520px;
        }

        .contact-line {
          width: 55px;
          height: 2px;
          background: #9aaa8d;
          margin: 22px auto 0;
        }

        .contact-layout {
          max-width: 1050px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.8fr 1.5fr;
          gap: 30px;
          align-items: stretch;
        }

        .contact-info {
          background: #526b55;
          border-radius: 18px;
          padding: 38px 30px;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .contact-info h2 {
          font-family: Georgia, serif;
          font-size: 29px;
          font-weight: 400;
          line-height: 1.4;
          margin: 0 0 18px;
        }

        .contact-info > div > p {
          color: #e0e8dc;
          font-size: 14px;
          line-height: 1.9;
        }

        .contact-feature {
          border-top: 1px solid rgba(255,255,255,0.2);
          padding-top: 20px;
          margin-top: 25px;
        }

        .contact-feature h3 {
          font-family: Georgia, serif;
          font-size: 17px;
          font-weight: 400;
          margin: 0 0 7px;
        }

        .contact-feature p {
          color: #e0e8dc;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .contact-decoration {
          font-size: 38px;
          text-align: right;
          margin-top: 35px;
          opacity: 0.8;
        }

        .contact-form-card {
          background: #fffefa;
          padding: 38px;
          border-radius: 18px;
          box-shadow: 0 8px 35px rgba(53,69,54,0.07);
          border: 1px solid #eeece3;
        }

        .form-heading {
          margin-bottom: 28px;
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
        }

        .contact-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .contact-field {
          margin-bottom: 21px;
        }

        .contact-field.full {
          grid-column: 1 / -1;
        }

        .contact-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #475b47;
          margin-bottom: 9px;
        }

        .contact-field input,
        .contact-field select,
        .contact-field textarea {
          width: 100%;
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
          min-height: 120px;
          resize: vertical;
        }

        .contact-field input[type="file"] {
          background: #f8f8f2;
          cursor: pointer;
        }

        .file-note {
          font-size: 12px;
          color: #71856d;
          margin-top: 8px;
        }

        .whatsapp-button {
          width: 100%;
          padding: 16px;
          margin-top: 5px;
          border: none;
          border-radius: 9px;
          background: #526b55;
          color: white;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.4px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .whatsapp-button:hover {
          background: #354d38;
          transform: translateY(-2px);
          box-shadow: 0 7px 18px rgba(53,77,56,0.18);
        }

        .contact-bottom {
          text-align: center;
          margin-top: 38px;
          color: #85877c;
          font-size: 14px;
        }

        .contact-bottom a {
          display: inline-block;
          margin-top: 10px;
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
            min-height: 300px;
          }
        }

        @media (max-width: 550px) {
          .contact-page {
            padding: 45px 5%;
          }

          .contact-hero h1 {
            font-size: 32px;
          }

          .contact-form-card {
            padding: 23px 18px;
          }

          .contact-form-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .contact-field.full {
            grid-column: auto;
          }

          .contact-info {
            padding: 28px 23px;
          }

          .form-heading h2 {
            font-size: 23px;
          }
        }
      `}</style>

      <div className="contact-page">

        <div className="contact-hero">
          <span className="contact-tag">We'd Love To Hear From You</span>

          <h1>Let's Create Something Special</h1>

          <p>
            Have a creative idea in mind? Tell us what you imagine.
            We'll turn your little ideas into something beautiful. 🤎
          </p>

          <div className="contact-line"></div>
        </div>

        <div className="contact-layout">

          <div className="contact-info">
            <div>
              <h2>A Little Idea Can Become Something Beautiful.</h2>

              <p>
                Every handmade creation starts with an idea.
                Share yours with us and let's make something
                special together.
              </p>

              <div className="contact-feature">
                <h3>♡ Made With Love</h3>
                <p>Every product is created with care and creativity.</p>
              </div>

              <div className="contact-feature">
                <h3>✦ Custom Designs</h3>
                <p>Your ideas, your colours, your own special design.</p>
              </div>

              <div className="contact-feature">
                <h3>☏ Easy Ordering</h3>
                <p>Send your request directly through WhatsApp.</p>
              </div>
            </div>

            <div className="contact-decoration">✿ ♡ ✿</div>
          </div>

          <div className="contact-form-card">

            <div className="form-heading">
              <h2>Custom Order Request</h2>
              <p>Fill in the details below to share your idea with us.</p>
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
