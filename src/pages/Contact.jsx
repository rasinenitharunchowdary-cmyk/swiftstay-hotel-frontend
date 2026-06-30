import { useRef, useState } from "react";
import PageWrapper from "../components/PageWrapper";

const faqs = [
  {
    question: "Can I change a booking?",
    answer: "Yes. Open the Bookings page and use the edit action for the reservation.",
  },
  {
    question: "Do you support airport pickup?",
    answer: "Yes. Add the request in your profile preferences or include it in a booking note.",
  },
  {
    question: "Can I book event space?",
    answer: "Yes. Send the date, guest count, and event type through the contact form.",
  },
];

const initialForm = {
  name: "",
  email: "",
  topic: "Reservation support",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const fieldRefs = {
    name: nameRef,
    email: emailRef,
    message: messageRef,
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!emailPattern.test(form.email)) nextErrors.email = "Enter a valid email.";
    if (form.message.trim().length < 12) nextErrors.message = "Message must be at least 12 characters.";

    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      fieldRefs[firstInvalidField].current?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(false);

    if (!validate()) return;

    setSubmitted(true);
    setForm(initialForm);
    window.setTimeout(() => setSubmitted(false), 3600);
  };

  return (
    <PageWrapper>
      <section className="section-padding">
        <div className="container-page">
          <div className="mb-8">
            <p className="section-kicker">Contact</p>
            <h1 className="section-title mt-2">Reach the SwiftStay desk</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-700">
              Send booking questions, dining requests, event details, or arrival notes to the front desk.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <form onSubmit={handleSubmit} className="glass-card p-5">
              <h2 className="text-lg font-semibold text-gray-900">Contact form</h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="label">Name</span>
                  <input
                    ref={nameRef}
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="field"
                    placeholder="Your name"
                  />
                  {errors.name && <span className="text-xs font-medium text-red-600">{errors.name}</span>}
                </label>

                <label className="grid gap-2">
                  <span className="label">Email</span>
                  <input
                    ref={emailRef}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="field"
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="text-xs font-medium text-red-600">{errors.email}</span>}
                </label>

                <label className="grid gap-2 sm:col-span-2">
                  <span className="label">Topic</span>
                  <select name="topic" value={form.topic} onChange={handleChange} className="field">
                    <option>Reservation support</option>
                    <option>Dining request</option>
                    <option>Event planning</option>
                    <option>Profile assistance</option>
                  </select>
                </label>

                <label className="grid gap-2 sm:col-span-2">
                  <span className="label">Message</span>
                  <textarea
                    ref={messageRef}
                    name="message"
                    rows="6"
                    value={form.message}
                    onChange={handleChange}
                    className="field resize-none"
                    placeholder="Share arrival details, event requirements, or a service request..."
                  />
                  {errors.message && <span className="text-xs font-medium text-red-600">{errors.message}</span>}
                </label>
              </div>

              {submitted && (
                <div className="mt-5 border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
                  Message sent successfully. A team member will follow up soon.
                </div>
              )}

              <button type="submit" className="btn-primary mt-6 w-full">
                Send message
              </button>
            </form>

            <aside className="grid gap-6">
              <div className="glass-card p-5">
                <h2 className="text-lg font-semibold text-gray-900">Hotel contact</h2>
                <div className="mt-4 grid gap-2 text-sm text-gray-700">
                  <p>Reservations: +91 40 5555 0198</p>
                  <p>Email: reservations@swiftstay.example</p>
                  <p>Location: 18 Lakefront Avenue, Hyderabad</p>
                  <p>Desk hours: 24 hours, every day</p>
                </div>
              </div>

              <div className="glass-card p-5">
                <h2 className="text-lg font-semibold text-gray-900">FAQ</h2>
                <div className="mt-4 grid gap-3">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={faq.question} className="rounded-md border border-gray-200 bg-white shadow-sm">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-gray-900"
                        >
                          {faq.question}
                          <span>{isOpen ? "-" : "+"}</span>
                        </button>
                        {isOpen && <p className="px-4 pb-4 text-sm leading-6 text-gray-700">{faq.answer}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
