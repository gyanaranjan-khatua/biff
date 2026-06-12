"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * ContactPage (Cinematic Dual Panel)
 *
 * - One page with three main parts:
 *   1) Contact Form (left / primary)
 *   2) Map & Directions (right top)
 *   3) Volunteer & Internship Form (right bottom)
 *
 * Notes:
 * - This is a frontend-only implementation with client-side validation and simulated submit handling.
 * - Replace the map iframe src with your own Google Maps embed key/URL if needed.
 * - Hook this up to your backend endpoints (e.g., /api/contact, /api/volunteer) to persist submissions.
 */

export default function ContactPage() {
  // Contact form state
  const [contact, setContact] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
    attachmentName: "",
  });
  const [contactCaptcha, setContactCaptcha] = useState("");
  const [contactStatus, setContactStatus] = useState(null); // null | "success" | "error" | "submitting"

  // Volunteer form state
  const [volunteer, setVolunteer] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    cityInstitution: "",
    areaOfInterest: [],
    availability: "",
    why: "",
    idProofName: "",
    resumeName: "",
  });
  const [volunteerStatus, setVolunteerStatus] = useState(null);
  const [volunteerCaptcha, setVolunteerCaptcha] = useState("");

  // Helper validators
  const isEmail = (v) => /\S+@\S+\.\S+/.test(v);
  const isPhone = (v) => /^[0-9+\-\s]{7,20}$/.test(v);

  // Subjects for contact dropdown
  const subjects = [
    "Film Submission Inquiry",
    "Delegate Registration",
    "Sponsorship / CSR",
    "Media & Press",
    "Workshops & Masterclasses",
    "Volunteer / Internship",
    "General Inquiry",
  ];

  // Area of interest options
  const interestOptions = [
    "Event Management",
    "Filmmaker Liaison",
    "Social Media",
    "Photography",
    "Video Editing",
    "Hospitality",
    "Technical Support",
    "Logistics & Coordination",
    "Research & Documentation",
  ];

  // CONTACT FORM HANDLERS
  function handleContactChange(e) {
    const { name, value, files } = e.target;
    if (name === "attachment") {
      setContact((s) => ({ ...s, attachmentName: files[0] ? files[0].name : "" }));
    } else {
      setContact((s) => ({ ...s, [name]: value }));
    }
  }

  function validateContact() {
    if (!contact.fullName.trim()) return "Please enter your full name.";
    if (!isEmail(contact.email)) return "Please enter a valid email address.";
    if (!isPhone(contact.phone)) return "Please enter a valid phone number.";
    if (!contact.message.trim()) return "Please write your message.";
    if (contactCaptcha.trim().toLowerCase() !== "biff") return "Please type 'BIFF' in captcha to verify.";
    return null;
  }

  async function submitContact(e) {
    e.preventDefault();
    setContactStatus("submitting");
    const err = validateContact();
    if (err) {
      setContactStatus("error");
      alert(err);
      setContactStatus(null);
      return;
    }

    // Simulate submission (replace with actual API call)
    try {
      await new Promise((res) => setTimeout(res, 900));
      setContactStatus("success");
      // reset
      setContact({
        fullName: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
        attachmentName: "",
      });
      setContactCaptcha("");
      // Show success notice (toast/inline)
      setTimeout(() => setContactStatus(null), 3000);
    } catch (e) {
      setContactStatus("error");
      alert("Submission failed. Please try again later.");
      setContactStatus(null);
    }
  }

  // VOLUNTEER FORM HANDLERS
  function handleVolunteerChange(e) {
    const { name, value, files, type, checked } = e.target;
    if (name === "idProof") {
      setVolunteer((s) => ({ ...s, idProofName: files[0] ? files[0].name : "" }));
    } else if (name === "resume") {
      setVolunteer((s) => ({ ...s, resumeName: files[0] ? files[0].name : "" }));
    } else if (type === "checkbox" && name === "areaOfInterest") {
      const newArr = volunteer.areaOfInterest.includes(value)
        ? volunteer.areaOfInterest.filter((i) => i !== value)
        : [...volunteer.areaOfInterest, value];
      setVolunteer((s) => ({ ...s, areaOfInterest: newArr }));
    } else {
      setVolunteer((s) => ({ ...s, [name]: value }));
    }
  }

  function validateVolunteer() {
    if (!volunteer.fullName.trim()) return "Please enter your full name.";
    if (!isEmail(volunteer.email)) return "Please enter a valid email address.";
    if (!isPhone(volunteer.phone)) return "Please enter a valid phone number.";
    if (!volunteer.areaOfInterest.length) return "Please select at least one area of interest.";
    if (!volunteer.why.trim()) return "Please tell us why you want to volunteer.";
    if (volunteerCaptcha.trim().toLowerCase() !== "biff") return "Please type 'BIFF' in captcha to verify.";
    return null;
  }

  async function submitVolunteer(e) {
    e.preventDefault();
    setVolunteerStatus("submitting");
    const err = validateVolunteer();
    if (err) {
      setVolunteerStatus("error");
      alert(err);
      setVolunteerStatus(null);
      return;
    }

    try {
      await new Promise((res) => setTimeout(res, 900));
      setVolunteerStatus("success");
      setVolunteer({
        fullName: "",
        email: "",
        phone: "",
        age: "",
        cityInstitution: "",
        areaOfInterest: [],
        availability: "",
        why: "",
        idProofName: "",
        resumeName: "",
      });
      setVolunteerCaptcha("");
      setTimeout(() => setVolunteerStatus(null), 3000);
    } catch (e) {
      setVolunteerStatus("error");
      alert("Submission failed. Please try again later.");
      setVolunteerStatus(null);
    }
  }

  // Small UI components
  const fieldClass =
    "w-full border border-[#d9d5cf] rounded-lg p-3 bg-[#fffdf9] placeholder:text-[#666]";

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#f8f5f0] to-[#f6f2e8] text-[#131b1c] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* LEFT: CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#fff8e6] to-[#fff2d9] rounded-2xl p-10 shadow-[0_10px_30px_rgba(20,20,20,0.08)] border-l-8 border-[#d4a74a]"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-[#8c6d1f] mb-3">Contact the BIFF Team</h1>
          <p className="text-[#3b3b3b] mb-6 leading-relaxed">
            Reach out to us for film submissions, delegate queries, sponsorship discussions,
            media requests, workshop coordination, or general enquiries. Please fill the form
            below with accurate details so our team can respond effectively. Response policy: our
            team aims to reply within 2–5 working days depending on query complexity.
          </p>

          <form onSubmit={submitContact} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                name="fullName"
                value={contact.fullName}
                onChange={handleContactChange}
                className={fieldClass}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={contact.email}
                  onChange={handleContactChange}
                  className={fieldClass}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                  name="phone"
                  value={contact.phone}
                  onChange={handleContactChange}
                  className={fieldClass}
                  placeholder="+91 9xxxxxxxxx"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <select
                name="subject"
                value={contact.subject}
                onChange={handleContactChange}
                className={fieldClass}
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                value={contact.message}
                onChange={handleContactChange}
                rows={6}
                className={fieldClass}
                placeholder="Write your query in detail..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Attachment (optional)</label>
              <input
                type="file"
                name="attachment"
                onChange={handleContactChange}
                className="w-full"
              />
              {contact.attachmentName && (
                <p className="text-xs text-[#555] mt-1">Selected: {contact.attachmentName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Captcha — type <span className="font-semibold">BIFF</span> to verify</label>
              <input
                value={contactCaptcha}
                onChange={(e) => setContactCaptcha(e.target.value)}
                className={fieldClass}
                placeholder="Type BIFF"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={contactStatus === "submitting"}
                className="px-6 py-3 bg-[#8c6d1f] text-white rounded-xl shadow hover:opacity-95 transition"
              >
                {contactStatus === "submitting" ? "Sending..." : "SEND MESSAGE"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setContact({
                    fullName: "",
                    email: "",
                    phone: "",
                    subject: "General Inquiry",
                    message: "",
                    attachmentName: "",
                  });
                  setContactCaptcha("");
                }}
                className="px-4 py-3 border border-[#d9d5cf] rounded-xl text-[#333] hover:bg-[#fff9f0] transition"
              >
                Reset
              </button>

              {contactStatus === "success" && (
                <span className="text-green-600 font-medium">Message sent ✓</span>
              )}
            </div>

            <p className="text-xs text-[#666] mt-2">
              Response Policy: we typically respond within 2–5 working days depending on the nature of the query.
            </p>
          </form>
        </motion.div>

        {/* RIGHT: MAP + VOLUNTEER (stacked) */}
        <div className="space-y-6">
          {/* MAP CARD */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#0f1416] text-[#f6f2ea] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.16)] border border-[#2f2f2f]"
          >
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-[#ffd873] mb-2">Map & Directions</h3>
              <p className="text-[#e6e1cf] leading-relaxed mb-4">
                Find the BIFF Festival Office and main venues in Bhubaneswar. Click the map to open full directions in Google Maps.
              </p>
            </div>

            {/* Embed Google Maps centered at Bhubaneswar (change src for your own embed) */}
            <div className="w-full h-64 md:h-64">
              <iframe
                title="BIFF Map - Bhubaneswar"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.886536944357!2d85.81616181488737!3d20.29605998637014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1908b7f9a8f7ed%3A0x3a1e9b53c3c6b3b5!2sBhubaneswar!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                loading="lazy"
                className="border-0"
                allowFullScreen
              />
            </div>

            <div className="p-6 border-t border-[#1c1c1c]">
              <p className="text-sm text-[#dcd7c1]">
                Festival Office — Bhubaneswar International Film Festival (BIFF), Bhubaneswar, Odisha, India. Directions available for airport, railway, and major roads. Nearby landmarks include Lingaraj Temple, Mukteswar, Rajarani and leading city hotels.
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  className="px-4 py-2 bg-[#ffd873] text-[#0f1416] rounded-lg font-medium hover:opacity-95 transition"
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps
                </a>
                <a
                  className="px-4 py-2 border border-[#575757] rounded-lg text-[#f0efe7] hover:bg-[#111419] transition"
                  href="#directions"
                >
                  View Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* VOLUNTEER CARD */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="bg-[#0f1416] text-[#f6f2ea] rounded-2xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.16)] border border-[#2f2f2f]"
          >
            <h3 className="text-2xl font-semibold text-[#ffd873] mb-3">Volunteer & Internship</h3>
            <p className="text-[#e6e1cf] leading-relaxed mb-4">
              Join the BIFF family. We welcome students and passionate individuals for roles in event operations, social media, hospitality, technical support and more. Complete the form below to apply — selected volunteers receive certificates, screening access, hands-on experience and networking opportunities.
            </p>

            <form onSubmit={submitVolunteer} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  name="fullName"
                  value={volunteer.fullName}
                  onChange={handleVolunteerChange}
                  placeholder="Full Name"
                  className="p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
                <input
                  name="email"
                  value={volunteer.email}
                  onChange={handleVolunteerChange}
                  placeholder="Email Address"
                  className="p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  name="phone"
                  value={volunteer.phone}
                  onChange={handleVolunteerChange}
                  placeholder="Phone Number"
                  className="p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
                <input
                  name="age"
                  value={volunteer.age}
                  onChange={handleVolunteerChange}
                  placeholder="Age"
                  className="p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
              </div>

              <input
                name="cityInstitution"
                value={volunteer.cityInstitution}
                onChange={handleVolunteerChange}
                placeholder="City + Institution / Profession"
                className="w-full p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
              />

              <div>
                <label className="text-sm text-[#e6e1cf] block mb-2">Area of Interest (select one or more)</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {interestOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-[#efece1]">
                      <input
                        type="checkbox"
                        name="areaOfInterest"
                        value={opt}
                        checked={volunteer.areaOfInterest.includes(opt)}
                        onChange={handleVolunteerChange}
                        className="accent-[#ffd873]"
                      />
                      <span className="text-sm">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-[#e6e1cf] block mb-2">Availability Dates</label>
                <input
                  name="availability"
                  value={volunteer.availability}
                  onChange={handleVolunteerChange}
                  placeholder="e.g., 10–20 Jan 2026"
                  className="w-full p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
              </div>

              <div>
                <label className="text-sm text-[#e6e1cf] block mb-2">Why do you want to volunteer at BIFF?</label>
                <textarea
                  name="why"
                  value={volunteer.why}
                  onChange={handleVolunteerChange}
                  rows={4}
                  placeholder="A short paragraph"
                  className="w-full p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-[#e6e1cf] block mb-1">Upload ID Proof</label>
                  <input type="file" name="idProof" onChange={handleVolunteerChange} className="w-full" />
                  {volunteer.idProofName && <p className="text-xs text-[#cfc6a8]">Selected: {volunteer.idProofName}</p>}
                </div>
                <div>
                  <label className="text-sm text-[#e6e1cf] block mb-1">Upload Resume (optional)</label>
                  <input type="file" name="resume" onChange={handleVolunteerChange} className="w-full" />
                  {volunteer.resumeName && <p className="text-xs text-[#cfc6a8]">Selected: {volunteer.resumeName}</p>}
                </div>
              </div>

              <div>
                <label className="text-sm text-[#e6e1cf] block mb-1">Captcha — type <span className="font-semibold">BIFF</span> to verify</label>
                <input
                  value={volunteerCaptcha}
                  onChange={(e) => setVolunteerCaptcha(e.target.value)}
                  placeholder="Type BIFF"
                  className="w-full p-3 rounded-lg bg-[#101316] border border-[#272727] text-[#efece1]"
                />
              </div>

              <div className="flex items-center gap-3 mt-2">
                <button
                  type="submit"
                  disabled={volunteerStatus === "submitting"}
                  className="px-5 py-3 bg-[#ffd873] text-[#0f1416] rounded-xl font-medium hover:opacity-95 transition"
                >
                  {volunteerStatus === "submitting" ? "Submitting..." : "JOIN THE BIFF TEAM"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setVolunteer({
                      fullName: "",
                      email: "",
                      phone: "",
                      age: "",
                      cityInstitution: "",
                      areaOfInterest: [],
                      availability: "",
                      why: "",
                      idProofName: "",
                      resumeName: "",
                    })
                  }
                  className="px-4 py-3 border border-[#333] rounded-xl text-[#efece1] hover:bg-[#0b0e0f] transition"
                >
                  Reset
                </button>

                {volunteerStatus === "success" && (
                  <span className="text-green-400 font-medium">Application submitted ✓</span>
                )}
              </div>

              <p className="text-xs text-[#cfc6a8] mt-3">
                Selected volunteers receive an official BIFF certificate, screening access, hands-on experience, and networking opportunities with national and international professionals.
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* OPTIONAL: Directions quick text (below panels on mobile) */}
      <div id="directions" className="max-w-7xl mx-auto mt-8">
        <div className="rounded-xl bg-white p-6 shadow border border-[#e7e5de]">
          <h4 className="text-lg font-semibold mb-2">Quick Directions</h4>
          <p className="text-sm text-[#444]">
            By flight: Biju Patnaik International Airport — then a 25–35 minute drive to central Bhubaneswar.
            By train: Bhubaneswar Railway Station is centrally located with easy taxi and auto access.
            By road: NH16 connects major city entry points. For exact venues, use the map above or contact the festival office.
          </p>
        </div>
      </div>
    </div>
  );
}
