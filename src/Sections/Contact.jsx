import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendToWhatsApp = (e) => {
    e.preventDefault();

    const phoneNumber = "9438157995"; // WhatsApp Number

     // Format the message for WhatsApp
    const text = `*New BIFF Contact Message*  
Name: ${form.name}  
Email: ${form.email}  
Message: ${form.message}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="w-full bg-[#faf7f2] text-[#223336]">
      {/* HEADER */}
      <div className="text-center py-12 px-6">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-2xl mx-auto text-lg opacity-80">
          For any queries related to the Bhubaneswar International Film Festival
          (BIFF), feel free to reach out. Our team is here to assist you.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 py-10">
        
        {/* LEFT DETAILS */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Festival Office</h2>

          <p className="text-lg leading-relaxed">
            <strong>Bhubaneswar International Film Festival (BIFF)</strong>
            <br />
            City of Temples, Bhubaneswar, Odisha, India
            <br />
            PIN: 751001
          </p>

          <div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-lg">info.biff2026@gmail.com</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-lg">+91 9438157995</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
            <p className="text-lg">Mon – Sat: 10:00 AM – 6:00 PM</p>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="bg-white shadow-xl rounded-xl p-8 border border-[#00000015]">
          <h2 className="text-2xl font-semibold mb-4">Send Us a Message</h2>

          <form className="space-y-4" onSubmit={sendToWhatsApp}>
            <div>
              <label className="block mb-2 font-medium">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 border border-[#ccc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4b98a]"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 border border-[#ccc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4b98a]"
                placeholder="Your email"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="w-full p-3 border border-[#ccc] rounded-lg h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#d4b98a]"
                placeholder="Write your message"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#223336] text-[#faf7f2] rounded-lg font-semibold hover:bg-[#1a252d] transition"
            >
              Send via WhatsApp
            </button>
          </form>
        </div>
      </div>

      {/* MAP */}
      <div className="w-full mt-10">
        <iframe
          title="BIFF Location Map"
          width="100%"
          height="400"
          loading="lazy"
          className="border-0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7483.18367378891!2d85.8832617525453!3d20.317155043628627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a190b18b89d2631%3A0x3b72f7cc8592d76a!2sSivasakti%20nagar%20Bhubaneswar!5e0!3m2!1sen!2sin!4v1771598813921!5m2!1sen!2sin"
        ></iframe>
      </div>

      {/* SPACING */}
      <div className="py-8"></div>
    </div>
  );
}

export default Contact;