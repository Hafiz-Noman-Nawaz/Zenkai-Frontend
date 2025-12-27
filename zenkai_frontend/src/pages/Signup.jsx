import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google"; // Import Google Component
import PageWrapper from "../components/layout/PageWrapper";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { AuthContext } from "../context/AuthContext";

const Signup = () => {
  const { register, googleLogin } = useContext(AuthContext); // Destructure googleLogin
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle Standard Email Signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    const result = await register(
      formData.name,
      formData.email,
      formData.password
    );
    setIsLoading(false);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message || "Registration failed");
    }
  };

  // Handle Google Signup
  const handleGoogleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    const result = await googleLogin(credentialResponse.credential);
    setIsLoading(false);

    if (result.success) {
      navigate("/"); // Redirect to Home
    } else {
      setError("Google Signup Failed");
    }
  };

  return (
    <PageWrapper className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 border shadow-2xl bg-zenkai-primary rounded-2xl border-zenkai-border">
        <h2 className="mb-6 text-3xl font-bold text-center text-white font-heading">
          Begin Your Journey
        </h2>

        {error && (
          <div className="p-3 mb-6 text-sm text-center text-red-400 border rounded bg-red-500/10 border-red-500/20">
            {error}
          </div>
        )}

        {/* Google Signup Section */}
        <div className="flex justify-center mb-6">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google Signup Failed")}
            theme="filled_black"
            shape="pill"
            text="signup_with" // Changes text to "Sign up with Google"
            width="300"
          />
        </div>

        <div className="relative flex items-center py-2 mb-6">
          <div className="flex-grow border-t border-zenkai-border"></div>
          <span className="flex-shrink-0 mx-4 text-xs text-zenkai-muted">
            OR SIGN UP WITH EMAIL
          </span>
          <div className="flex-grow border-t border-zenkai-border"></div>
        </div>

        {/* Standard Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Son Goku"
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="you@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            placeholder="••••••••"
            required
          />
          <Input
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({ ...formData, confirmPassword: e.target.value })
            }
            placeholder="••••••••"
            required
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-center text-zenkai-muted">
          Already have an account?{" "}
          <Link to="/login" className="text-zenkai-highlight hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </PageWrapper>
  );
};

export default Signup;
