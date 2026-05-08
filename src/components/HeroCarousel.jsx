import React, { useState } from "react";
import solarImg from "../assets/images/solar.jpg";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Hash,
  ReceiptText,
  CheckCircle,
  Calculator,
  Zap,
} from "lucide-react";

const SolarLandingPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile_number: "",
    city: "",
    pin_code: "",
    monthly_electricity_bill: "",
    system_size: "",
    installation_type: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Name & City → only letters + space
    if (name === "name" || name === "city") {
      value = value.replace(/[^A-Za-z\s]/g, "");
    }

    // Mobile → only numbers, max 10
    if (name === "mobile_number") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    // Pin → only numbers, max 6
    if (name === "pin_code") {
      value = value.replace(/\D/g, "").slice(0, 6);
    }

    // Bill → only numbers
    if (name === "monthly_electricity_bill") {
      value = value.replace(/\D/g, "");
    }

    // System size → allow digits + dot (e.g. 2.5)
    if (name === "system_size") {
      value = value.replace(/[^0-9.]/g, "");
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 3 || formData.name.trim().length > 50) {
      newErrors.name = "Name must be between 3 and 50 characters";
    }

    if (!formData.email.match(/^\S+@\S+\.\S+$/)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.mobile_number.match(/^[0-9]{10}$/)) {
      newErrors.mobile_number = "10-digit mobile required";
    }

    if (!formData.city.trim() || formData.city.trim().length < 3) {
      newErrors.city = "Minimum 3 characters required";
    }

    if (!formData.pin_code.match(/^[0-9]{6}$/)) {
      newErrors.pin_code = "6-digit Pin required";
    }

    if (!formData.monthly_electricity_bill || Number(formData.monthly_electricity_bill) <= 0) {
      newErrors.monthly_electricity_bill = "Enter valid bill amount";
    }

    // ✅ Added validation
    if (!formData.system_size || Number(formData.system_size) <= 0) {
      newErrors.system_size = "Enter valid system size";
    }

    if (!formData.installation_type) {
      newErrors.installation_type = "Select installation type";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // Debug: confirm payload
      console.log("Submitting payload:", JSON.stringify(formData, null, 2));

      await fetch(
        "https://script.google.com/macros/s/AKfycbwKKgS6mhWZ7VRJKmRX8V-_Nc-zIhdw7M8ixZsSp9BT4RzDaYQUbZfSPx-rS-MigoHDbw/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

    toast.success("Data submitted successfully ✅");
      setFormData({
        name: "",
        email: "",
        mobile_number: "",
        city: "",
        pin_code: "",
        monthly_electricity_bill: "",
        system_size: "",
        installation_type: "",
      });
    } catch (err) {
   
        toast.error("Something went wrong ❌")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-[#001a4d] via-[#002d72] to-[#001a4d] text-white flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-8">

        {/* LEFT CONTENT */}
        <div className="lg:w-3/5 space-y-6">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-2 rounded-full text-cyan-400 text-xs font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Go Green, Save Money
          </div>

          <h1 className="text-2xl lg:text-5xl font-bold leading-snug">
            Cut Your Electricity Bill <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              Up to 100%
            </span>
          </h1>

          <p className="text-gray-300 text-sm lg:text-base max-w-lg leading-relaxed">
            Join the solar revolution. Get a free consultation and customized quote
            for your home or business today.
          </p>

          <div className="flex flex-wrap gap-4">
            {["Zero Maintenance", "25 Years Warranty", "Government Subsidy"].map((text, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-medium">
                <CheckCircle className="text-green-400 w-4 h-4" /> {text}
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="hidden lg:block relative group rounded-xl overflow-hidden shadow-xl border border-white/10 max-h-[260px]">
            <img
              src={solarImg}
              alt="Solar Panels"
              className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full lg:w-2/5 relative pb-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20"></div>

          <div className="relative bg-white text-slate-900 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold mb-1">Contact Now</h3>
            <p className="text-gray-500 mb-4 text-xs">
              Fill in the details for a free solar site audit.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <InputGroup
                icon={<User size={16} />}
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputGroup
                  icon={<Mail size={16} />}
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                <InputGroup
                  icon={<Phone size={16} />}
                  name="mobile_number"
                  placeholder="Mobile"
                  value={formData.mobile_number}
                  onChange={handleChange}
                  error={errors.mobile_number}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InputGroup
                  icon={<MapPin size={16} />}
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  error={errors.city}
                />
                <InputGroup
                  icon={<Hash size={16} />}
                  name="pin_code"
                  placeholder="Pin Code"
                  value={formData.pin_code}
                  onChange={handleChange}
                  error={errors.pin_code}
                />
              </div>

              <InputGroup
                icon={<ReceiptText size={16} />}
                name="monthly_electricity_bill"
                placeholder="Avg Monthly Bill (₹)"
                value={formData.monthly_electricity_bill}
                onChange={handleChange}
                error={errors.monthly_electricity_bill}
              />

              {/* ✅ FIXED: correct value binding + error key */}
              <InputGroup
                icon={<Calculator size={16} />}
                name="system_size"
                placeholder="System Size (KW)"
                value={formData.system_size}
                onChange={handleChange}
                error={errors.system_size}
              />

              {/* ✅ FIXED: correct error key + placeholder option */}
              <SelectGroup
                icon={<Zap size={16} />}
                name="installation_type"
                value={formData.installation_type}
                onChange={handleChange}
                error={errors.installation_type}
                options={[
                  { value: "with", label: "With Material" },
                  { value: "without", label: "Installation Only" },
                ]}
              />

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 rounded-xl shadow-md transition active:scale-[0.98] disabled:opacity-70 text-sm"
              >
                {loading ? "Processing..." : "Get Started"}
              </button>

              <p className="text-center text-[9px] text-gray-400 mt-2 uppercase tracking-widest">
                Your data is safe with us
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Input
const InputGroup = ({ icon, error, ...props }) => (
  <div className="space-y-1">
    <div
      className={`flex items-center border rounded-xl px-3 py-2.5 transition-all focus-within:ring-2 focus-within:ring-blue-500 ${
        error ? "border-red-500 bg-red-50" : "border-gray-200 bg-gray-50"
      }`}
    >
      <span className="text-gray-400 mr-2">{icon}</span>
      <input
        {...props}
        className="w-full bg-transparent outline-none text-sm placeholder:text-gray-400"
      />
    </div>
    {error && <p className="text-red-500 text-[11px] font-medium ml-1">{error}</p>}
  </div>
);

// Reusable Select
const SelectGroup = ({ icon, error, options, ...props }) => (
  <div className="space-y-1">
    <div
      className={`flex items-center border rounded-xl px-3 py-2.5 transition-all focus-within:ring-2 focus-within:ring-blue-500 ${
        error ? "border-red-500 bg-red-50" : "border-gray-200 bg-gray-50"
      }`}
    >
      <span className="text-gray-400 mr-2">{icon}</span>
      <select
        {...props}
        className="w-full bg-transparent outline-none text-sm text-slate-700"
      >
        <option value="" disabled>
          Select installation type
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
    {error && <p className="text-red-500 text-[11px] font-medium ml-1">{error}</p>}
  </div>
);

export default SolarLandingPage;
