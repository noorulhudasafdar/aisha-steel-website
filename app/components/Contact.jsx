
"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Business Enquiry"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101315] px-6 py-28 md:px-12"
    >
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#e87532]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-[#e87532]">
            Get In Touch
          </p>

          <h2 className="text-4xl font-black uppercase leading-tight text-white md:text-6xl">
            Let's Start a
            <br />
            <span className="text-[#e87532]">
              Conversation.
            </span>
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            Have a business enquiry or want to know more about
            our steel products? Get in touch with us.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">

          {/* Company Information */}
          <div className="space-y-8 lg:col-span-2">

            <div className="border-l-2 border-[#e87532] bg-[#191e21] p-7">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#e87532]">
                Company
              </p>

              <h3 className="text-2xl font-bold text-white">
                Aisha Steel Mills Limited
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Connecting industries through steel manufacturing
                and industrial solutions.
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#e87532]">
                Business Enquiries
              </p>

              <p className="text-sm leading-7 text-gray-400">
                For verified telephone numbers, email addresses
                and company location, visit the official website.
              </p>
            </div>

            <a
              href="https://www.aishasteel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex border border-[#e87532] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#e87532] transition hover:bg-[#e87532] hover:text-white"
            >
              Official Website ↗
            </a>
          </div>

          {/* Contact Form */}
          <div className="border border-white/10 bg-[#191e21] p-7 md:p-10 lg:col-span-3">

            <h3 className="mb-8 text-2xl font-bold text-white">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Your Name
                  </label>

                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border border-white/10 bg-[#101315] px-4 py-4 text-white outline-none transition focus:border-[#e87532]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Email Address
                  </label>

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border border-white/10 bg-[#101315] px-4 py-4 text-white outline-none transition focus:border-[#e87532]"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Subject
                </label>

                <input
                  required
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  className="w-full border border-white/10 bg-[#101315] px-4 py-4 text-white outline-none transition focus:border-[#e87532]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Your Message
                </label>

                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none border border-white/10 bg-[#101315] px-4 py-4 text-white outline-none transition focus:border-[#e87532]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#e87532] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black md:w-auto"
              >
                Prepare Enquiry ↗
              </button>

              <p className="text-xs leading-6 text-gray-500">
                This demonstration form opens your default email
                application. It does not directly submit data
                to Aisha Steel Mills.
              </p>

            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row">

            <p className="text-sm font-bold tracking-widest text-white">
              AISHA<span className="text-[#e87532]">.</span> STEEL
            </p>

            <p className="text-xs text-gray-500">
              © 2026 Aisha Steel Mills Limited. Academic Website Concept.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
