import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="bg-black py-24 text-white">

      <div className="mx-auto max-w-3xl px-5 text-center">

        <p className="mb-4 text-xs font-semibold tracking-[0.25em]">
          JOIN THE LIST
        </p>

        <h2 className="font-display text-4xl sm:text-5xl">
          10% off your first order.
        </h2>

        <p className="mt-4 text-gray-400">
          Sign up for new arrivals,
          private edits and exclusive offers.
        </p>

        {submitted ? (
          <p className="mt-8">
            Thanks! Check your inbox
            for your welcome offer.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-lg border-b border-gray-600"
          >

            <input
              type="email"
              required
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="Your email address"
              className="flex-1 bg-transparent py-4 text-white outline-none placeholder:text-gray-500"
            />

            <button
              type="submit"
              className="px-2 text-sm"
            >
              Subscribe →
            </button>

          </form>
        )}

      </div>

    </section>
  );
}

export default Newsletter;