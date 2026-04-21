import { useState } from "react";
import ScrollToTop from "../components/ScrollToTop";

const ServiceForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    meetingDate: "",
    meetingTime: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // connect backend here
  };

  return (
    <section className="bg-white py-24">
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-sm text-black mb-4 block">SharkMindAI</span>

          <h1 className="text-5xl lg:text-6xl font-bold text-black leading-tight mb-8">
            Let's discuss your project
          </h1>

          <p className="text-gray-700 text-lg mb-6 max-w-xl">
            We are committed to understanding your requirements and crafting a
            tailored solution that aligns with your goals.
          </p>

          <p className="text-gray-700 text-lg max-w-xl">
            Enter your details and someone from our team will reach out to find a
            time to connect with you.
          </p>
        </div>

        {/* RIGHT FORM */}
        <div>
          <h2 className="text-4xl font-bold text-[#84e3f8] mb-10">
            Get In Touch
          </h2>

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* Full Name */}
            <div>
              <label className="block text-black font-medium mb-2">
                Full Name*
              </label>
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-black font-medium mb-2">
                Email*
              </label>
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-black font-medium mb-2">
                Phone Number*
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="(201) 555-0123"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-black font-medium mb-2">
                Service Required*
              </label>
              <select
                name="service"
                required
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
              >
                <option value="">Select a service</option>
                <option>App Development</option>
                <option>Web Development</option>
                <option>UI / UX Design</option>
                <option>Artificial Intelligence</option>
              </select>
            </div>

            {/* Meeting Schedule */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-black font-medium mb-2">
                  Meeting Date*
                </label>
                <input
                  type="date"
                  name="meetingDate"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
                />
              </div>

              <div>
                <label className="block text-black font-medium mb-2">
                  Meeting Time*
                </label>
                <input
                  type="time"
                  name="meetingTime"
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-black font-medium mb-2">
                Project Details
              </label>
              <textarea
                name="message"
                rows="4"
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-300 focus:border-[#84e3f8] outline-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-md bg-[#84e3f8] text-white font-semibold hover:bg-teal-300 transition"
            >
              Submit Request
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ServiceForm;
