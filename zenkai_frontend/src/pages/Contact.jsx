import React, { useState } from "react";
import PageWrapper from "../components/layout/PageWrapper";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../api/client"; // Import the API client

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // FIX: Added 'async' keyword here
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send data to backend
      await api.post("/contact", {
        name: e.target[0].value,
        email: e.target[1].value,
        message: e.target[2].value,
      });

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Transmission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper className="max-w-2xl px-6 py-12 mx-auto">
      <h1 className="mb-8 text-4xl font-bold text-center text-white font-heading">
        Contact Protocol
      </h1>

      {submitted ? (
        <div className="p-8 text-center border bg-green-500/10 border-green-500/20 rounded-xl animate-fade-in">
          <h3 className="mb-2 text-xl font-bold text-green-400">
            Transmission Received
          </h3>
          <p className="text-zenkai-muted">
            Our support team will respond within 24 hours.
          </p>
          <Button
            variant="ghost"
            onClick={() => setSubmitted(false)}
            className="mt-4"
          >
            Send another message
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6 border bg-zenkai-primary rounded-2xl border-zenkai-border"
        >
          <Input label="Name" placeholder="Your Name" required />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            required
          />
          <div>
            <label className="block mb-2 text-sm font-medium text-zenkai-muted">
              Message
            </label>
            <textarea
              className="w-full h-32 px-4 py-3 text-white transition-colors border rounded bg-zenkai-dark border-zenkai-border focus:outline-none focus:border-zenkai-highlight"
              placeholder="How can we help you?"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Transmitting..." : "Transmit Message"}
          </Button>
        </form>
      )}

      <div className="mt-12 text-sm text-center text-zenkai-muted">
        <p>Email: support@zenkai.store</p>
        <p>HQ: Tokyo, Japan (Virtual Office)</p>
      </div>
    </PageWrapper>
  );
};

export default Contact;
