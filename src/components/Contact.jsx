import React, { useState } from "react";
import { Phone, Mail } from "lucide-react";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const myNumber = "919015366795";

    const text =
      `*🚀 NEW PORTFOLIO INQUIRY* %0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Interested In:* ${formData.subject}%0A%0A` +
      `*Message:* ${formData.message}`;

    const url = `https://wa.me/${myNumber}?text=${text}`;
    window.open(url, "_blank");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div id="contact" className="bg-black text-white">
      <section className="pt-24 pb-12 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
          Get In <span className="text-orange-500">Touch</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Have a project in mind or just want to say hi? Let’s build something
          powerful together.
        </p>

        <div className="h-1.5 w-24 bg-linear-to-r from-orange-500 to-amber-400 mx-auto rounded-full mt-8"></div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Contact Information
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I typically respond within 24 hours. Ready to start your next
                project?
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center space-x-4 hover:shadow-lg hover:shadow-orange-500/20 transition-all">
                <div className="p-3 bg-orange-500/10 text-orange-400 rounded-lg">
                  <Mail />
                </div>
                <div>
                  <p className="font-bold text-white">Email Me</p>
                  <p className="text-gray-400 text-sm">
                    adarshsakshi576@gmail.com
                  </p>
                </div>
              </div>

              <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 flex items-center space-x-4 hover:shadow-lg hover:shadow-amber-500/20 transition-all">
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
                  <Phone />
                </div>
                <div>
                  <p className="font-bold text-white">WhatsApp / Phone</p>
                  <p className="text-gray-400 text-sm">+91 90153 66795</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <span className="text-gray-500 font-medium">Find me on:</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-orange-500 hover:text-orange-400 font-bold transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-amber-400 hover:text-amber-300 font-bold transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl shadow-2xl shadow-orange-500/10 border border-zinc-800">
            <h3 className="text-2xl font-bold text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  onChange={handleChange}
                  name="name"
                  value={formData.name}
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full p-4 bg-black border border-zinc-700 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all text-white"
                />
                <input
                  onChange={handleChange}
                  name="email"
                  value={formData.email}
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full p-4 bg-black border border-zinc-700 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all text-white"
                />
              </div>

              <select
                onChange={handleChange}
                name="subject"
                value={formData.subject}
                required
                className="w-full p-4 bg-black border border-zinc-700 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none cursor-pointer text-white"
              >
                <option value="" disabled>
                  Select Subject
                </option>
                <option value="Web Development">Web Development</option>
                <option value="Frontend Design">Frontend Design</option>
                <option value="MERN Stack Project">MERN Stack Project</option>
                <option value="Other">Other</option>
              </select>

              <textarea
                onChange={handleChange}
                name="message"
                value={formData.message}
                required
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full p-4 bg-black border border-zinc-700 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none transition-all text-white"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-linear-to-r from-orange-500 to-amber-400 text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-orange-500/30"
              >
                Send Message via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
