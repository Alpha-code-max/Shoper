"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  UserPlus,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useAuthStore } from "../../store/authStore";

export default function RegisterPage() {
  const { register, loading } = useAuthStore();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({ type: "", message: "" });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (!password) return { label: "", color: "", width: "0%" };
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    switch (score) {
      case 0:
      case 1:
        return { label: "Weak", color: "bg-red-500", width: "25%" };
      case 2:
        return { label: "Fair", color: "bg-orange-400", width: "50%" };
      case 3:
        return { label: "Good", color: "bg-yellow-400", width: "75%" };
      case 4:
      case 5:
        return { label: "Strong", color: "bg-emerald-600", width: "100%" };
      default:
        return { label: "", color: "", width: "0%" };
    }
  };

  const passwordStrength = useMemo(
    () => getPasswordStrength(formData.password),
    [formData.password]
  );

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Please confirm your password";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      setFeedback({ type: "success", message: "🎉 Registration successful!" });
      setTimeout(() => setFeedback({ type: "", message: "" }), 4000);
    } catch {
      setFeedback({
        type: "error",
        message: "Registration failed. Please try again.",
      });
      setTimeout(() => setFeedback({ type: "", message: "" }), 5000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-white dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <motion.div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-gray-700 transition-colors relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 bg-transparent rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 dark:text-white text-black " />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Create Account
            </h1>
            <p className="text-gray-500 dark:text-gray-400">Sign up to get started</p>
          </motion.div>

          {/* Form Fields */}
          <div className="space-y-4">
            {[
              { id: "name", label: "Full Name", icon: User, placeholder: "Enter your full name" },
              { id: "username", label: "Username", icon: User, placeholder: "Choose a username" },
              { id: "email", label: "Email Address", icon: Mail, placeholder: "Enter your email", type: "email" },
            ].map((field, i) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {field.label}
                </label>
                <div className="relative">
                  <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    value={(formData as any)[field.id]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                  />
                </div>
                {errors[field.id] && <p className="text-red-500 text-sm mt-1">{errors[field.id]}</p>}
              </motion.div>
            ))}

            {/* Password Inputs */}
            {[
              { id: "password", label: "Password", show: showPassword, setShow: setShowPassword },
              { id: "confirmPassword", label: "Confirm Password", show: showConfirmPassword, setShow: setShowConfirmPassword },
            ].map((field, i) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.05 }}
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{field.label}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    value={(formData as any)[field.id]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    type={field.show ? "text" : "password"}
                    placeholder={field.label}
                    className="w-full pl-11 pr-12 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => field.setShow(!field.show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {field.show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {field.id === "password" && formData.password && (
                  <div className="mt-2">
                    <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: passwordStrength.width }}
                        className={`h-2 ${passwordStrength.color} rounded-full transition-all duration-300`}
                      ></motion.div>
                    </div>
                    <p className={`text-sm mt-1 font-medium ${passwordStrength.color.replace("bg-", "text-")}`}>
                      {passwordStrength.label}
                    </p>
                  </div>
                )}

                {errors[field.id] && <p className="text-red-500 text-sm mt-1">{errors[field.id]}</p>}
              </motion.div>
            ))}

            {/* Register Button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={loading}
              className="w-full px-4 py-3 rounded-lg font-semibold transition-colors duration-200 bg-emerald-600 hover:bg-emerald-700 text-white text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </motion.button>

            {/* Feedback */}
            <AnimatePresence>
              {feedback.type && (
                <motion.div
                  key={feedback.type}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg shadow-sm mt-4 text-sm font-medium border ${
                    feedback.type === "error"
                      ? "bg-red-100 dark:bg-red-900/40 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300"
                      : "bg-green-100 dark:bg-emerald-900/40 border-green-300 dark:border-emerald-500 text-green-700 dark:text-emerald-300"
                  }`}
                >
                  {feedback.type === "error" ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                  <span>{feedback.message}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Login Link */}
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <Link href="/auth/login">
                <button className="text-emerald-600 hover:text-emerald-700 font-semibold">Sign in</button>
              </Link>
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
