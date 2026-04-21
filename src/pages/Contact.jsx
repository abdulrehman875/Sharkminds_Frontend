import React, { useState } from "react";
import axios from "axios";
import WordReveal from "../components/WordReveal";
import OurPartner from "../components/OurPartner";
import ScrollToTop from "../components/ScrollToTop";

const Contact = () => {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await axios.post(
        `${apiBaseUrl}/api/contact`,
        formData
      );

      if (response.data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="w-full py-20 px-6 bg-gray-50">
      <ScrollToTop />
      <h1 className="text-center text-4xl font-bold mb-6">
        Contact <span className="text-[#84e3f8]">Us</span>
      </h1>

      <p className="text-center text-black max-w-3xl mx-auto mb-10">
        <WordReveal text="Have questions, business inquiries, or want to collaborate? Our team at SharkMinds AI is ready to assist you."/>
      </p>

      <h1 className="text-center text-xl font-bold mb-6">
       <WordReveal text= "Email : sharkmindsai.pk@gmail.com"/>
      </h1>

      <h1 className="text-center text-xl font-bold mb-6">
        <WordReveal text="Contact : +92 305 4249761"/>
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-lg">

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <div>
            <label className="text-gray-700 font-medium">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-[#84e3f8] outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-700 font-medium">Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-[#84e3f8] outline-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-gray-700 font-medium">Message</label>
            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-[#84e3f8] outline-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#84e3f8] text-white py-3 rounded-xl font-semibold hover:bg-[#6cd7ee] transition"
          >
            {status === "sending" ? "Sending..." : "Schedule a Meeting"}
          </button>
        </form>

        {/* Status Messages */}
        {status === "success" && (
          <p className="text-green-600 text-center mt-4 font-medium">
            Message sent successfully! ✔
          </p>
        )}

        {status === "error" && (
          <p className="text-red-600 text-center mt-4 font-medium">
            Something went wrong. Please try again. ❌
          </p>
        )}
      </div>
      <OurPartner/> 
    </div>
  );
};

export default Contact;
