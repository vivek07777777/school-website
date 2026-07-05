import { useState, ChangeEvent, FormEvent } from "react";
import { MapPin, PhoneCall, MailOpen, Clock, Send, Info, CheckCircle } from "lucide-react";
import { SchoolConfig } from "../types";

interface ContactSectionProps {
  config: SchoolConfig;
}

export default function ContactSection({ config }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({ name: "", phone: "", email: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-amber-600">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-gray-900 mt-2">
            Contact Our Admissions Desk
          </h2>
          <div 
            className="h-1 w-16 mx-auto mt-4 rounded-full" 
            style={{ backgroundColor: config.primaryColor }}
          />
          <p className="text-sm sm:text-base text-gray-500 mt-3">
            Have any queries about fee configurations, admissions criteria, or transport routes? Write to us or call our central office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
            <h3 className="text-xl font-bold text-gray-900 font-display">
              General Information
            </h3>
            <p className="text-sm text-gray-600">
              Our support helpline is active during regular school operating hours. Parents are welcome to visit our counseling rooms for manual registration catalogues.
            </p>

            <div className="space-y-4">
              
              {/* Address Card */}
              <div className="p-5 bg-slate-50 border border-gray-100 rounded-2xl flex gap-4 school-shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Campus Address</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                    {config.address}
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-5 bg-slate-50 border border-gray-100 rounded-2xl flex gap-4 school-shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Phone Lines</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {config.phone}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Helpline Support Desk</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-5 bg-slate-50 border border-gray-100 rounded-2xl flex gap-4 school-shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                  <MailOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Email Support</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {config.email}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Prompt administrative response</p>
                </div>
              </div>

              {/* Operating Hours Card */}
              <div className="p-5 bg-slate-50 border border-gray-100 rounded-2xl flex gap-4 school-shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">School Timings</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {config.timing}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Visitor consultation hours</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side: Form Container */}
          <div className="lg:col-span-7 bg-slate-50 border border-gray-100 p-8 rounded-3xl school-shadow-md text-left">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900 font-display">
                  Quick Inquiry & Admission Request
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-normal">
                  Fill up your student profiles and submit this form. An academic advisor will reach out to schedule an interaction session.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Parent Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 99999 88888"
                      className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. ramesh@gmail.com"
                    className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Inquiry Message / Class Seeking
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly state seeks (e.g. Seeking Nursery admission for my 4 year old daughter for session 2026-27)"
                    className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                {/* Action Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="contact-form-submit-btn"
                  className="w-full py-4 text-xs font-bold uppercase tracking-widest text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: config.primaryColor }}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Processing Profile...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              // Beautiful Feedback Container confirming "This is a demo website"
              <div className="py-8 text-center flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 font-display">
                    Thank You For Registering!
                  </h3>
                  <p className="text-sm font-semibold text-emerald-600">
                    Form Validation & Visual Submission Succeeded.
                  </p>
                </div>

                {/* Info Callout explaining "This is a demo website" */}
                <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-left max-w-lg flex gap-3.5">
                  <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-black uppercase text-amber-800 tracking-wider">
                      This is a Demo Website
                    </h4>
                    <p className="text-xs text-amber-950 mt-1 leading-relaxed">
                      No backend is connected. In a production launch, this inquiry form would automatically trigger real-time email alerts, save student leads to your school's <strong>Firestore/SQL Database</strong>, or synchronize directly with <strong>Google Sheets</strong> and administrative CRMs.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  id="reset-form-demo-btn"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-gray-600 border border-gray-200 hover:bg-gray-100 transition-all cursor-pointer"
                >
                  Send Another Demo Submission
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
