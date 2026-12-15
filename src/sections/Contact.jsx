import {useEffect, useRef, useState} from "react";
import emailjs from '@emailjs/browser';
import {RiArrowRightLine, RiCheckLine, RiGithubFill, RiLinkedinFill, RiMailLine} from "react-icons/ri";
import strawHatHead from "../assets/straw-hat-head.png";

const email = "aspasic21@gmail.com";
const EMPTY_FORM = {name: "", email: "", message: "", company: ""};

const LOG = [
    {label: "Position", value: "Hudson, WI · Minneapolis–St. Paul area", note: "44°58′N 92°45′W"},
    {label: "Heading", value: "Open to software engineering roles"},
    {label: "Response", value: "Usually within a day or two"},
];

const Contact = ({ref}) => {
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);
    const [copied, setCopied] = useState(false);

    const [form, setForm] = useState(EMPTY_FORM);
    const copiedTimer = useRef(null);

    useEffect(() => () => clearTimeout(copiedTimer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            clearTimeout(copiedTimer.current);
            copiedTimer.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    };

    // Only the success note clears itself — an error stays until the next attempt so it can't be missed.
    useEffect(() => {
        if (statusMessage?.type === "success") {
            const timer = setTimeout(() => setStatusMessage(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [statusMessage]);

    const handleChange = ({target: {name, value}}) => {
        setForm((prev) => ({...prev, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Honeypot: the hidden "company" field is invisible to people, so only bots fill it in.
        if (form.company) {
            setForm(EMPTY_FORM);
            setStatusMessage({type: "success", text: "Signal received — I'll be in touch soon."});
            return;
        }

        setLoading(true);
        setStatusMessage(null);

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: form.name,
                    to_name: "Aleksandar Spasic",
                    from_email: form.email,
                    message: form.message
                },
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                    blockHeadless: true,
                    limitRate: {id: "contact-form", throttle: 60000},
                }
            );

            setStatusMessage({ type: "success", text: "Signal received — I'll be in touch soon." });
            setForm(EMPTY_FORM);
        } catch (error) {
            if (error?.status === 429) {
                setStatusMessage({type: "error", text: "Message already sent. Please wait a minute before sending another."});
            } else {
                console.error(error);
                setStatusMessage({type: "error", text: `Something went wrong. Please try again, or email me at ${email}.`});
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <section ref={ref} className="c-space my-20 scroll-mt-20">
            <p className="eyebrow">Send a Signal &middot; Get in Touch</p>
            <h2 className="head-text">Contact Me</h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <form onSubmit={handleSubmit} className="flex flex-col space-y-7">
                    <label className="space-y-3">
                        <span className="field-label">Name</span>
                        <input
                            type="text"
                            name="name"
                            autoComplete="name"
                            maxLength={100}
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="field-input"
                            placeholder="Your name"
                        />
                    </label>
                    <label className="space-y-3">
                        <span className="field-label">Email</span>
                        <input
                            type="email"
                            name="email"
                            autoComplete="email"
                            maxLength={254}
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="field-input"
                            placeholder="you@company.com"
                        />
                    </label>
                    <label className="space-y-3">
                        <span className="field-label">Message</span>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            maxLength={5000}
                            className="field-input"
                            placeholder="I'd love to discuss an opportunity..."
                        />
                    </label>

                    <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute -left-[9999px] h-px w-px opacity-0"
                    />

                    <button className="field-btn" type="submit" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message'}
                        <RiArrowRightLine className="field-btn_arrow"/>
                    </button>

                    <p
                        role="status"
                        aria-live="polite"
                        className={`text-center text-sm min-h-[1.25rem] font-mono ${statusMessage ? (statusMessage.type === "success" ? "text-teal" : "text-rust") : ""}`}
                    >
                        {statusMessage?.text}
                    </p>
                </form>

                <aside className="log-card">
                    <img
                        src={strawHatHead}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute top-4 right-4 sm:top-5 sm:right-5 w-16 sm:w-20 -rotate-6"
                    />

                    <p className="eyebrow">Log Entry</p>

                    <dl className="mt-6 space-y-5">
                        {LOG.map(({label, value, note}) => (
                            <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 items-baseline">
                                <dt className="field-label">{label}</dt>
                                <dd className="text-foam">
                                    {value}
                                    {note && <span className="block mt-1 font-mono text-xs tracking-wider text-white-500">{note}</span>}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-8 pt-6 border-t border-black-300">
                        <p className="field-label">Direct Channels</p>
                        <div className="mt-4 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={copyEmail}
                                aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
                                className={`contact-link ${copied ? "border-gold/60 text-gold" : ""}`}
                            >
                                {copied ? <RiCheckLine className="w-5 h-5"/> : <RiMailLine className="w-5 h-5"/>}
                                {copied ? "Copied!" : email}
                            </button>
                            <a href="https://github.com/spasic21" target="_blank" rel="noreferrer" className="contact-link">
                                <RiGithubFill className="w-5 h-5"/> GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/aleksandar-spasic-628094a6" target="_blank" rel="noreferrer" className="contact-link">
                                <RiLinkedinFill className="w-5 h-5"/> LinkedIn
                            </a>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Contact;
