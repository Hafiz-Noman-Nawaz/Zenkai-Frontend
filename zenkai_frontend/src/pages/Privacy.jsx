import React from "react";
import PageWrapper from "../components/layout/PageWrapper";

const Privacy = () => {
  return (
    <PageWrapper className="max-w-4xl px-6 py-12 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-white font-heading">
        Privacy Policy
      </h1>

      <div className="space-y-6 prose prose-invert prose-slate max-w-none text-zenkai-muted">
        <p className="text-sm">
          Last Updated: {new Date().toLocaleDateString()}
        </p>

        <section>
          <h2 className="mb-2 text-xl font-bold text-white">1. Introduction</h2>
          <p>
            Welcome to Zenkai. We respect your privacy and are committed to
            protecting your personal data. This privacy policy will inform you
            as to how we look after your personal data when you visit our
            website.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-white">
            2. Data We Collect
          </h2>
          <p>
            We may collect, use, store and transfer different kinds of personal
            data about you which we have grouped together follows: Identity Data
            (username), Contact Data (email, delivery address), and Transaction
            Data (payments, order history).
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-white">
            3. How We Use Your Data
          </h2>
          <p>
            We will only use your personal data when the law allows us to. Most
            commonly, we will use your personal data in the following
            circumstances: Where we need to perform the contract we are about to
            enter into or have entered into with you (e.g., shipping your
            order).
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-xl font-bold text-white">
            4. Data Security
          </h2>
          <p>
            We have put in place appropriate security measures to prevent your
            personal data from being accidentally lost, used or accessed in an
            unauthorized way.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
};

export default Privacy;
