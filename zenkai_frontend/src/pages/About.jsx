import React from "react";
import PageWrapper from "../components/layout/PageWrapper";
import { motion } from "framer-motion";

const About = () => {
  return (
    <PageWrapper className="max-w-4xl px-6 py-12 mx-auto">
      <div className="space-y-12">
        <section className="space-y-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl font-heading"
          >
            The Zenkai Philosophy
          </motion.h1>
          <p className="text-xl italic text-zenkai-muted">
            "Power comes in response to a need, not a desire."
          </p>
        </section>

        <section className="p-8 space-y-6 border bg-zenkai-primary rounded-2xl border-zenkai-border">
          <h2 className="text-2xl font-bold text-white">Our Origin</h2>
          <p className="leading-relaxed text-zenkai-muted">
            ZENKAI (全開) means "Full Throttle" or "Full Power." In the world of
            anime, it represents the moment a character breaks past their limits
            to protect what matters most.
          </p>
          <p className="leading-relaxed text-zenkai-muted">
            We started this brand because we were tired of "cheap" anime
            merchandise. We didn't want plastic toys; we wanted **artifacts**.
            We wanted jewelry and accessories that felt like they came straight
            from the lore—items you can wear to a business meeting or a
            convention with equal pride.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="p-6 transition-colors border border-zenkai-border rounded-xl hover:border-zenkai-highlight">
            <h3 className="mb-2 text-xl font-bold text-zenkai-highlight">
              Premium Materials
            </h3>
            <p className="text-sm text-zenkai-muted">
              Stainless steel, sterling silver, and high-grade alloys. Designed
              to last through every battle.
            </p>
          </div>
          <div className="p-6 transition-colors border border-zenkai-border rounded-xl hover:border-zenkai-highlight">
            <h3 className="mb-2 text-xl font-bold text-zenkai-highlight">
              Subtle Design
            </h3>
            <p className="text-sm text-zenkai-muted">
              References that only true fans will recognize, packaged in a
              minimalist aesthetic.
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default About;
