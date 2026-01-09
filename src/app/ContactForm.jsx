import React from "react";

export default function ContactForm() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F1F5F1] via-[#CFE3D2] to-[#194E20] flex flex-col">
      
      {/* Main Content */}
      <main className="flex-1 flex justify-center px-4 pt-20">
        <div className="w-full max-w-md">
          
          {/* Header */}
          <div className="mb-10 text-center">
            <button className="mb-6 text-left text-black flex items-center gap-2 md:hidden">
              ← Back
            </button>

            <h3 className="text-lg font-medium text-gray-800">
              We’d love to hear from you. Have a question?
              <br />
              Reach out anytime.
            </h3>
          </div>

          {/* Form Card */}
          <div className="bg-gray-100 rounded-2xl shadow-2xl px-6 py-8">
            <form className="space-y-6">
              
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full rounded-md border border-gray-300 px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* Submit */}
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition"
                >
                  Send Message
                </button>
              </div>

            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-6 text-center">
        <p className="text-white text-sm">
          Copyright © 2025 AADA. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
