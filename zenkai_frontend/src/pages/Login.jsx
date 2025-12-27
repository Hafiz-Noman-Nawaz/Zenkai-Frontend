import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google"; // Import Google Component
import PageWrapper from "../components/layout/PageWrapper";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [localError, setLocalError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setIsLoading(true);

    const result = await login(formData.email, formData.password);
    setIsLoading(false);

    if (result.success) {
      const storedUser = JSON.parse(localStorage.getItem("zenkai_user"));
      if (storedUser?.role === "admin") navigate("/admin/dashboard");
      else navigate("/dashboard");
    } else {
      setLocalError(result.message || "Invalid credentials");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    const result = await googleLogin(credentialResponse.credential);
    setIsLoading(false);

    if (result.success) {
      const storedUser = JSON.parse(localStorage.getItem("zenkai_user"));
      if (storedUser?.role === "admin") navigate("/admin/dashboard");
      else navigate("/dashboard");
    } else {
      setLocalError("Google Login Failed");
    }
  };

  return (
    <PageWrapper className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 border shadow-2xl bg-zenkai-primary rounded-2xl border-zenkai-border">
        <h2 className="mb-6 text-3xl font-bold text-center text-white font-heading">
          Welcome Back
        </h2>

        {localError && (
          <div className="p-3 mb-6 text-sm text-center text-red-400 border rounded bg-red-500/10 border-red-500/20">
            {localError}
          </div>
        )}

        {/* Google Login Section */}
        <div className="flex justify-center mb-6">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setLocalError("Google Login Failed")}
            theme="filled_black"
            shape="pill"
            width="300"
          />
        </div>

        <div className="relative flex items-center py-2 mb-6">
          <div className="flex-grow border-t border-zenkai-border"></div>
          <span className="flex-shrink-0 mx-4 text-xs text-zenkai-muted">
            OR CONTINUE WITH EMAIL
          </span>
          <div className="flex-grow border-t border-zenkai-border"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Authenticating..." : "Sign In"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-center text-zenkai-muted">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="cursor-pointer text-zenkai-highlight hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </PageWrapper>
  );
};

export default Login;
