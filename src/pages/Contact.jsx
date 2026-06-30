import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import PageWrapper from "../components/PageWrapper";

const contactCards = [
  { label: "Reservations", value: "+91 40 5555 0198", icon: Phone },
  { label: "Email", value: "reservations@swiftstay.example", icon: Mail },
  { label: "Location", value: "18 Lakefront Avenue, Hyderabad", icon: MapPin },
  { label: "Desk hours", value: "24 hours, every day", icon: Clock },
];

const faqs = [
  {
    question: "Can I change a booking after creating it?",
    answer: "Yes. The Bookings page supports edit and delete actions with localStorage persistence.",
  },
  {
    question: "Do room filters stay in the URL?",
    answer: "Yes. The Rooms route uses useSearchParams so filters can be copied, refreshed, and shared.",
  },
  {
    question: "Where are profile preferences stored?",
    answer: "Profile preferences are held in Context API state and persisted through the custom localStorage hook.",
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
          <div className="mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="section-kicker">Contact</p>
              <h1 className="section-title mt-3">Reach the SwiftStay desk</h1>
              <p className="mt-5 text-base leading-8 text-ink/70 dark:text-pearl/70">
                Send booking questions, event inquiries, service requests, or profile updates through
                a validated contact form that focuses the first invalid input using useRef.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="glass-card rounded-[1.5rem] p-5">
                    <Icon className="text-emerald dark:text-champagne" size={23} />
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink/50 dark:text-pearl/50">
                      {card.label}
                    </p>
                    <p className="mt-1 font-semibold text-ink dark:text-pearl">{card.value}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <form onSubmit={handleSubmit} className="glass-card rounded-[1.75rem] p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald/10 text-emerald dark:bg-champagne/20 dark:text-champagne">
                  <MessageCircle size={23} />
                </span>
                <div>
                  <p className="section-kicker">Message form</p>
                  <h2 className="mt-1 text-2xl font-semibold text-ink dark:text-pearl">Contact concierge</h2>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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
                  {errors.name && <span className="text-xs font-semibold text-clay">{errors.name}</span>}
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
                  {errors.email && <span className="text-xs font-semibold text-clay">{errors.email}</span>}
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
                  {errors.message && <span className="text-xs font-semibold text-clay">{errors.message}</span>}
                </label>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-5 rounded-2xl border border-emerald/25 bg-emerald/10 px-4 py-3 text-sm font-semibold text-emerald dark:border-champagne/25 dark:bg-champagne/20 dark:text-champagne"
                  >
                    Message sent successfully. A concierge will follow up soon.
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="submit" className="btn-primary mt-6 w-full">
                <Send size={18} /> Send message
              </motion.button>
            </form>

            <div className="grid gap-6">
              <div className="relative min-h-[19rem] overflow-hidden rounded-[1.75rem] bg-ink p-6 text-pearl shadow-luxury">
                <div
                  className="absolute inset-0 opacity-65"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgba(217,181,111,0.24), rgba(45,106,79,0.36)), url('https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="relative z-10 flex h-full flex-col justify-end">
                  <p className="section-kicker text-champagne">Map placeholder</p>
                  <h2 className="mt-2 text-2xl font-semibold">Lakefront district, Hyderabad</h2>
                  <p className="mt-2 text-sm leading-6 text-pearl/70">
                    Replace this visual placeholder with an embedded map provider when backend or API
                    keys are available.
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-[1.75rem] p-5 sm:p-6">
                <p className="section-kicker">FAQ</p>
                <div className="mt-4 grid gap-3">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={faq.question} className="rounded-2xl border border-ink/10 bg-white/50 dark:border-white/10 dark:bg-white/10">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-semibold text-ink dark:text-pearl"
                        >
                          {faq.question}
                          <ChevronDown
                            size={18}
                            className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <p className="px-4 pb-4 text-sm leading-6 text-ink/60 dark:text-pearl/60">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
