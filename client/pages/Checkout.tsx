import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { countries } from "@shared/countries";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface FormErrors {
  email?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardHolder?: string;
}

type FlowStage = "idle" | "processing" | "3ds_intro" | "3ds_challenge" | "rejected" | "completed";

export default function Checkout() {
  const { cartItem, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolder: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [stage, setStage] = useState<FlowStage>("idle");

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const timersRef = useRef<number[]>([]);

  // Redirect if no item in cart
  useEffect(() => {
    if (!cartItem) {
      navigate("/shop");
    }
  }, [cartItem, navigate]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  if (!cartItem) {
    return null;
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation (optional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    const nameRegex = /^[\p{L}\p{M}'\- ]+$/u;

    // Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!nameRegex.test(formData.firstName)) {
      newErrors.firstName = "Only letters, spaces, hyphens, and apostrophes";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!nameRegex.test(formData.lastName)) {
      newErrors.lastName = "Only letters, spaces, hyphens, and apostrophes";
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    } else if (!nameRegex.test(formData.city)) {
      newErrors.city = "Only letters, spaces, hyphens, and apostrophes";
    }
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    } else if (!/^\d+$/.test(formData.postalCode)) {
      newErrors.postalCode = "Digits only";
    }
    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    // Card validation
    const rawCard = formData.cardNumber.replace(/\s/g, "");
    if (!rawCard.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (!/^\d{16}$/.test(rawCard)) {
      newErrors.cardNumber = "Please enter a valid card number";
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!formData.expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (!expiryRegex.test(formData.expiryDate)) {
      newErrors.expiryDate = "Please enter valid expiry date (MM/YY)";
    }

    const cvvRegex = /^\d{3,4}$/;
    if (!formData.cvv.trim()) {
      newErrors.cvv = "CVV is required";
    } else if (!cvvRegex.test(formData.cvv)) {
      newErrors.cvv = "Please enter valid CVV";
    }

    if (!formData.cardHolder.trim()) {
      newErrors.cardHolder = "Cardholder name is required";
    } else if (!nameRegex.test(formData.cardHolder)) {
      newErrors.cardHolder = "Only letters, spaces, hyphens, and apostrophes";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    // Format card number
    if (name === "cardNumber") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim()
        .slice(0, 19);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format expiry date
    else if (name === "expiryDate") {
      const formatted = value
        .replace(/\D/g, "")
        .slice(0, 4)
        .replace(/(\d{2})(\d{0,2})/, (m, a, b) => (b ? `${a}/${b}` : a));
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Format CVV
    else if (name === "cvv") {
      const formatted = value.replace(/\D/g, "").slice(0, 4);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Numeric postal code
    else if (name === "postalCode") {
      const formatted = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    }
    // Text-only fields (supporting unicode letters)
    else if (
      name === "firstName" ||
      name === "lastName" ||
      name === "city" ||
      name === "cardHolder"
    ) {
      const formatted = value.replace(/[^\p{L}\p{M}\s'\-]/gu, "");
      setFormData((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setStage("processing");

    const t1 = window.setTimeout(() => {
      setStage("3ds_intro");

      const t2 = window.setTimeout(() => {
        setStage("3ds_challenge");
      }, 2000);
      timersRef.current.push(t2);
    }, 3000);
    timersRef.current.push(t1);
  };

  const submitOtp = () => {
    if (!/^\d{6}$/.test(otp)) {
      setOtpError("Enter 6-digit code");
      return;
    }
    setOtpError(undefined);
    setStage("completed");
    setIsCompleted(true);
    removeFromCart();
    setIsSubmitting(false);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-2 md:px-4 py-20 md:py-32">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 bg-koffee-green rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-koffee-dark-blue" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-4 font-archivo">
              Order Confirmed!
            </h1>

            <p className="text-koffee-text-gray mb-8">
              Thank you for your order. Your free sample will be shipped to you
              soon.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop">
                <Button className="bg-koffee-purple text-white hover:bg-koffee-purple/90">
                  Continue Shopping
                </Button>
              </Link>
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-koffee-gray">
      <div className="bg-white border-b">
        <div className="container mx-auto px-2 md:px-4 py-4">
          <Link
            to="/shop"
            className="inline-flex items-center text-koffee-dark-blue hover:text-koffee-purple transition-colors"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5 mr-1 md:mr-2" />
            <span className="text-sm md:text-base">Back to Shop</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-2 md:px-4 py-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-koffee-dark-blue mb-6 md:mb-8 font-archivo text-center">
            Checkout
          </h1>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
              <h2 className="text-xl font-bold text-koffee-dark-blue mb-6">
                Order Summary
              </h2>

              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={cartItem.product.image}
                    alt={cartItem.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-koffee-dark-blue mb-1">
                    {cartItem.product.name}
                  </h3>
                  <p className="text-sm text-koffee-text-gray mb-2">
                    {cartItem.product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-koffee-text-gray">Quantity: 1</span>
                    <span className="font-bold text-koffee-dark-blue">
                      <p>0.00$</p>
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t mt-6 pt-6">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-koffee-dark-blue">Total</span>
                  <span className="text-koffee-dark-blue"><p>0.00$</p></span>
                </div>
                <p className="text-sm text-koffee-green mt-2">Free Sample - No charge</p>
                <p className="text-sm text-koffee-text-gray">Sample size: 250g</p>
                <p className="text-sm text-koffee-text-gray mt-1">No charge will be made. Card details are required only for fraud prevention and verification.</p>
              </div>
            </div>

            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Contact Information</h3>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Email Address (optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full pl-10 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.email ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Enter your email (optional)"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Shipping Address</h3>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.firstName ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="First name"
                      />
                      {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.lastName ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Last name"
                      />
                      {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="address" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.address ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Street address"
                    />
                    {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.city ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="City"
                      />
                      {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                    </div>

                    <div>
                      <label htmlFor="postalCode" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.postalCode ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="Postal code"
                      />
                      {errors.postalCode && <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>}
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <label htmlFor="country" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Country
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.country ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                      >
                        <option value="">Select country</option>
                        {countries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country}</p>}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-md">
                  <h3 className="text-lg font-bold text-koffee-dark-blue mb-4">Payment Information</h3>

                  <div className="mb-4">
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-koffee-text-gray" />
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        maxLength={19}
                        inputMode="numeric"
                        pattern="[0-9 ]*"
                        className={`w-full pl-10 pr-20 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cardNumber ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="1234 5678 9012 3456"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                        <img
                          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAzMiAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0iI0VCMDAxQiIvPgo8cGF0aCBkPSJNMTIuMDggMTQuMjJIMTAuNzJMMTEuNCA2LjI1SDEyLjc2TDEyLjA4IDE0LjIyWk0xOC4yNCA2LjUzQzE3Ljg4IDYuMzcgMTcuMjggNi4yIDE2LjUyIDYuMkMxNS4wNCA2LjIgMTQgNi45MSAxMy45OSA3Ljk1QzEzLjk5IDguNzIgMTQuNjQgOS4xNSAxNS4xNCA5LjQzQzE1LjY2IDkuNzIgMTUuODQgOS45MiAxNS44NCAxMC4yQzE1LjgzIDEwLjY0IDE1LjMxIDEwLjg0IDE0LjgyIDEwLjg0QzE0LjE0IDEwLjg0IDEzLjc4IDEwLjY5IDEzLjI0IDEwLjQ1TDEzIDEwLjMzTDEyLjc3IDExLjkzQzEzLjE5IDEyLjEyIDEzLjk1IDEyLjI3IDE0Ljc0IDEyLjI3QzE2LjMyIDEyLjI3IDE3LjM1IDExLjU3IDE3LjM2IDEwLjQ2QzE3LjM2IDkuODUgMTcuMDEgOS40MSAxNi4yIDkuMDlDMTUuNzQgOC44NSAxNS40NiA4LjY3IDE1LjQ2IDguMzlDMTUuNDYgOC4xNCAxNS43NiA3Ljg4IDE2LjQzIDcuODhDMTcgNy44NyAxNy40MyA4LjAyIDE3Ljc3IDguMTlMMTcuOTYgOC4yOUwxOC4yNCA2LjUzWk0yMy40IDEyLjIxQzIzLjY4IDEyLjIxIDIzLjk0IDEyLjIxIDI0LjE2IDEyLjIxTDI1LjIgNi4yNEgyNC4wNEMyMy43IDYuMjQgMjMuNDMgNi4zNSAyMy4yOSA2LjcyTDIwLjc2IDEyLjIxSDIyLjQzQzIyLjQzIDEyLjIxIDIyLjczIDExLjM2IDIyLjggMTEuMTZIMjQuNzZMMjMuNCAxMi4yMVpNMjMuMTYgMTAuMTFIMjQuNDFMMjMuNzkgOC4xOUwyMy4xNiAxMC4xMVpNMTEuMTYgNi4yNUw5LjcgMTAuODhMOS42IDEwLjQ0TDkuMDcgNy4zOUM4Ljk0IDYuOSA4LjUgNi41OSA4IDYuMzhMMOS4yOCAxMi4yMUgxMC45NkwxMi44OCA2LjI1SDExLjE2WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+"
                          alt="Visa"
                          className="w-5 h-5 border border-white"
                          style={{ margin: "-2px -3px -7px 0" }}
                        />
                        <img
                          src="https://cdn.builder.io/api/v1/image/assets%2Faa57fa3495ed440bb8d5e43633a5eae3%2Fb06545ee54ef4728b9c82a7890201872"
                          alt="Mastercard"
                          className="w-6 h-4 bg-white border border-gray-100"
                          style={{ color: "rgb(40, 50, 79)" }}
                        />
                      </div>
                    </div>
                    {errors.cardNumber && <p className="mt-1 text-xs text-red-600">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="col-span-2">
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        maxLength={5}
                        inputMode="numeric"
                        pattern="[0-9/]*"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.expiryDate ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && <p className="mt-1 text-xs text-red-600">{errors.expiryDate}</p>}
                    </div>

                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                          errors.cvv ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                        }`}
                        placeholder="123"
                      />
                      {errors.cvv && <p className="mt-1 text-xs text-red-600">{errors.cvv}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cardHolder" className="block text-sm font-medium text-koffee-dark-blue mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      id="cardHolder"
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm ${
                        errors.cardHolder ? "border-red-300 focus:ring-red-200" : "border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple"
                      }`}
                      placeholder="Name on card"
                    />
                    {errors.cardHolder && <p className="mt-1 text-xs text-red-600">{errors.cardHolder}</p>}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-koffee-dark-blue border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : (
                    "Confirm Order"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {stage === "processing" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">
            <div className="w-10 h-10 border-4 border-koffee-purple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-koffee-dark-blue font-semibold">Processing payment…</p>
            <p className="text-sm text-koffee-text-gray mt-1">Please wait</p>
          </div>
        </div>
      )}

      {stage === "3ds_intro" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">

            <div className="w-8 h-8 border-4 border-koffee-dark-blue border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-koffee-dark-blue font-semibold">3D Secure</p>
            <p className="text-sm text-koffee-text-gray mt-1">Authenticating…</p>
          </div>
        </div>
      )}

      {stage === "3ds_challenge" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">

            <h4 className="text-lg font-semibold text-koffee-dark-blue mb-2">3D Secure Verification</h4>
            <p className="text-sm text-koffee-text-gray mb-4">Enter the 6‑digit code sent to your phone</p>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                setOtp(v);
                if (otpError) setOtpError(undefined);
              }}
              className="w-full px-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 transition-colors text-sm border-gray-200 focus:ring-koffee-purple/20 focus:border-koffee-purple tracking-widest text-center"
              placeholder="••••••"
            />
            {otpError && <p className="mt-2 text-xs text-red-600">{otpError}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                onClick={() => {
                  setStage("idle");
                  setIsSubmitting(false);
                  setOtp("");
                  setOtpError(undefined);
                }}
              >
                Cancel
              </Button>
              <Button className="bg-koffee-purple text-white hover:bg-koffee-purple/90" onClick={submitOtp}>
                Verify
              </Button>
            </div>
          </div>
        </div>
      )}

      {stage === "rejected" && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm text-center shadow-xl">
            <h4 className="text-lg font-semibold text-koffee-dark-blue mb-2">Payment Not Approved</h4>
            <p className="text-sm text-koffee-text-gray mb-4">Please try again or use a different card.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="border-koffee-dark-blue text-koffee-dark-blue hover:bg-koffee-dark-blue hover:text-white"
                onClick={() => {
                  setOtp("");
                  setOtpError(undefined);
                  setStage("3ds_challenge");
                }}
              >
                Try Again
              </Button>
              <Button
                className="bg-koffee-purple text-white hover:bg-koffee-purple/90"
                onClick={() => {
                  setIsSubmitting(false);
                  setStage("idle");
                }}
              >
                Use Different Card
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
