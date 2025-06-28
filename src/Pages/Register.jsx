import { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion";
import { FaGoogle, FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../Provider/AuthContext";
import Swal from "sweetalert2";

const Register = () => {
  const { createUser } = use(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  //   const validate = () => {
  //     const newErrors = {};

  //     if (!formData.name.trim()) newErrors.name = "Name is required";
  //     if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
  //       newErrors.email = "Invalid email";

  //     if (formData.password.length < 6) {
  //       newErrors.password = "Password must be at least 6 characters";
  //     } else if (!formData.password.match(/[A-Z]/)) {
  //       newErrors.password = "Must include uppercase letter";
  //     } else if (!formData.password.match(/[a-z]/)) {
  //       newErrors.password = "Must include lowercase letter";
  //     }

  //     setErrors(newErrors);
  //     return Object.keys(newErrors).length === 0;
  //   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
const formData = new FormData(form);
const { email, password, ...userProfile } = Object.fromEntries(formData.entries());

createUser(email, password)
  .then((result) => {
    console.log("Firebase user:", result.user);

    // Profile info DB te save
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        ...userProfile,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your profile has been created",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  })
  .catch((error) => {
    console.log(error);
  });


    // if (!validate()) return;

    // setLoading(true);
    // try {
    //   const result = await createUser(formData.email, formData.password);

    // await updateProfile(result.user, {
    //   displayName: formData.name,
    //   photoURL: formData.photoURL || null,
    // });

    // Save to your backend database
    // const saveUser = {
    //   name: formData.name,
    //   email: formData.email,
    //   photoURL: formData.photoURL,
    // };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-teal-100 p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-teal-600 p-6 text-center">
            <motion.h2
              className="text-3xl font-bold text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}>
              Create Your Account
            </motion.h2>
            <motion.p
              className="text-teal-100 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}>
              Join our freelance community today
            </motion.p>
          </div>

          <div className="p-6">
            {errors.general && (
              <div className="alert alert-error mb-4">
                <div className="flex-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 mx-2 stroke-current">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path>
                  </svg>
                  <label>{errors.general}</label>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`input input-bordered w-full ${
                    errors.name
                      ? "input-error"
                      : "focus:border-teal-600 focus:ring-teal-600"
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input input-bordered w-full ${
                    errors.email
                      ? "input-error"
                      : "focus:border-teal-600 focus:ring-teal-600"
                  }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Profile Photo URL{" "}
                  <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  name="photoURL"
                  value={formData.photoURL}
                  onChange={handleChange}
                  className="input input-bordered w-full focus:border-teal-600 focus:ring-teal-600"
                  placeholder="https://example.com/photo.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`input input-bordered w-full ${
                      errors.password
                        ? "input-error"
                        : "focus:border-teal-600 focus:ring-teal-600"
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-400 hover:text-teal-600"
                    onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Must contain uppercase, lowercase, and at least 6 characters
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="btn btn-block bg-teal-600 hover:bg-teal-700 border-none text-white mt-6"
                disabled={loading}>
                {loading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  "Create Account"
                )}
              </motion.button>
            </form>

            <div className="divider text-gray-400 my-6">OR</div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-outline btn-block border-gray-600 text-black gap-2">
              <FaGoogle className="text-red-500" />
              Sign up with Google
            </motion.button>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-teal-600 hover:text-teal-500 transition-colors">
                Log in here
              </Link>
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-4 text-center text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}>
          © {new Date().getFullYear()} TaskFlow. All rights reserved.
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Register;
