import React, { useState } from "react";

function DelegateRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    nationality: "",
    city: "",
    category: "",
    purpose: [],
    organization: "",
    festival: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "purpose") {
      let updated = [...formData.purpose];
      if (checked) updated.push(value);
      else updated = updated.filter((item) => item !== value);

      setFormData({ ...formData, purpose: updated });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = () => {
    const message = `
🎬 BIFF Delegate Registration

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}
🌍 Nationality: ${formData.nationality}
📍 Location: ${formData.city}

🎭 Category: ${formData.category}

🎯 Purpose: ${formData.purpose.join(", ")}

🏢 Organization: ${formData.organization}
🎥 Previous Festival: ${formData.festival}

✅ Declaration: ${formData.agree ? "Accepted" : "Not Accepted"}
`;

    const whatsappUrl = `https://wa.me/917008635259?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="min-h-screen bg-[#0b0b0d] text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 font-serif">
          Delegate Registration
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto mb-10 rounded-full"></div>

        {/* FORM */}
        <div className="grid md:grid-cols-2 gap-6">

          <input name="name" placeholder="Full Name"
            onChange={handleChange}
            className="input" />

          <input name="email" placeholder="Email Address"
            onChange={handleChange}
            className="input" />

          <input name="phone" placeholder="Mobile Number"
            onChange={handleChange}
            className="input" />

          <input name="nationality" placeholder="Nationality"
            onChange={handleChange}
            className="input" />

          <input name="city" placeholder="City / Country"
            onChange={handleChange}
            className="input" />

        </div>

        {/* CATEGORY */}
        <div className="mt-10">
          <p className="text-amber-400 mb-3">Delegate Category</p>
          <select name="category" onChange={handleChange} className="input w-full">
            <option value="">Select Category</option>
            <option>Filmmaker / Director</option>
            <option>Producer</option>
            <option>Actor / Performer</option>
            <option>Student</option>
            <option>Film Professional</option>
            <option>Media / Press</option>
            <option>Film Enthusiast</option>
            <option>Other</option>
          </select>
        </div>

        {/* PURPOSE */}
        <div className="mt-10">
          <p className="text-amber-400 mb-3">Purpose of Participation</p>

          <div className="grid md:grid-cols-2 gap-3 text-gray-300">
            {[
              "Film Screenings",
              "Networking / Industry Interaction",
              "Workshops / Masterclasses",
              "Film Market / Business",
              "Cultural Events",
            ].map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="purpose"
                  value={item}
                  onChange={handleChange}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* ADDITIONAL */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <input
            name="organization"
            placeholder="Organization / Institute"
            onChange={handleChange}
            className="input"
          />

          <select
            name="festival"
            onChange={handleChange}
            className="input"
          >
            <option value="">Previous Festival Participation</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>

        {/* DECLARATION */}
        <div className="mt-8">
          <label className="flex items-center gap-2 text-gray-300">
            <input type="checkbox" name="agree" onChange={handleChange} />
            I confirm the above information is correct and agree to BIFF terms.
          </label>
        </div>

        {/* BUTTON */}
        <div className="text-center mt-10">
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-semibold rounded-full shadow-lg hover:scale-105 transition"
          >
            Register as Delegate
          </button>
        </div>
      </div>

      {/* Tailwind reusable input style */}
      <style jsx>{`
        .input {
          padding: 12px;
          border-radius: 10px;
          background: #111;
          border: 1px solid #333;
          outline: none;
          transition: 0.3s;
        }
        .input:focus {
          border-color: #fbbf24;
          box-shadow: 0 0 10px rgba(251, 191, 36, 0.4);
        }
      `}</style>
    </section>
  );
}

export default DelegateRegistration;