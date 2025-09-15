import { useState } from "react";
import { Link } from "react-router-dom";
import { X, Send, User, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "../components/Navigation";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />

        <main className="max-w-2xl mx-auto p-2 md:p-4 pt-20 md:pt-32">
          <div className="bg-koffee-gray rounded-3xl p-4 md:p-8 text-center">
            <div className="w-12 md:w-16 h-12 md:h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <Send className="w-6 md:w-8 h-6 md:h-8 text-koffee-dark-blue" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-3 md:mb-4 font-archivo">
              Message Sent Successfully!
            </h1>

            <p className="text-sm md:text-base text-koffee-text-gray mb-6 md:mb-8">
              Thank you for contacting us. We'll get back to you within 24
              hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", message: "" });
                }}
                className="bg-koffee-purple text-white hover:bg-koffee-purple/90"
              >
                Send Another Message
              </Button>

              <Link to="/">
                <Button
                  variant="outline"
                  className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                >
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="max-w-2xl mx-auto p-2 md:p-4 pt-20 md:pt-32">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <div className="flex justify-between items-center mb-4 md:mb-6 px-2">
            <h1 className="text-2xl md:text-4xl font-bold text-koffee-dark-blue font-archivo">
              Contact Us
            </h1>
            <Link
              to="/"
              className="p-2 hover:bg-koffee-gray rounded-full transition-colors"
            >
              <X className="w-5 md:w-6 h-5 md:h-6 text-koffee-text-gray hover:text-koffee-dark-blue" />
            </Link>
          </div>

          <p className="text-koffee-text-gray text-sm md:text-lg px-2">
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-koffee-gray rounded-3xl p-4 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs md:text-sm font-semibold text-koffee-dark-blue mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-koffee-text-gray" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full pl-10 md:pl-12 pr-4 py-2 md:py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm md:text-base ${
                    errors.name
                      ? "border-red-300 focus:ring-red-200"
                      : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                  }`}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs md:text-sm text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-koffee-dark-blue mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-koffee-text-gray" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors ${
                    errors.email
                      ? "border-red-300 focus:ring-red-200"
                      : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                  }`}
                  placeholder="Enter your email address"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-koffee-dark-blue mb-2"
              >
                Message
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-koffee-text-gray" />
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className={`w-full pl-12 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors resize-none ${
                    errors.message
                      ? "border-red-300 focus:ring-red-200"
                      : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                  }`}
                  placeholder="Tell us what's on your mind..."
                />
              </div>
              {errors.message && (
                <p className="mt-1 text-sm text-red-600">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-koffee-purple hover:bg-koffee-purple/90 text-white py-3 md:py-4 text-base md:text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 md:w-5 h-4 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm md:text-base">Sending...</span>
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Send className="w-4 md:w-5 h-4 md:h-5" />
                  <span className="text-sm md:text-base">Send Message</span>
                </span>
              )}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
