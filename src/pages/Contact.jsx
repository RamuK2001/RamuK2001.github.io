import { useState } from "react";
import { Check, Copy, Download, Loader2, Mail, Phone, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import { Socials } from "./Home";
import TypedHeading from "../components/TypedHeading";
import { DrawIcon } from "../components/Motion";

function ContactLink({ href, value, icon: Icon, label }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError(true);
    }
  }

  return (
    <div>
      <div className="contact-line">
        <a href={href}><DrawIcon icon={Icon} size={18} /> {value}</a>
        <button type="button" className="icon-button" aria-label={"Copy " + label} title={"Copy " + label} onClick={copy}>
          {copied ? <Check className="confirmed" size={17} /> : <Copy size={16} />}
        </button>
      </div>
      <span role="status" className={error ? "form-error" : "sr-only"}>
        {error ? "Couldn’t copy automatically. Select the text to copy it." : copied ? "Copied" : ""}
      </span>
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mjkokndo", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Message rejected");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="/contact" aria-labelledby="contact-heading">
      <div className="wrap section contact-inner">
        <div>
          <TypedHeading id="contact-heading">Let’s talk</TypedHeading>
          <p>Have a data or AI engineering role in mind, or a question about my work? Send me a message.</p>
          <ContactLink href={"mailto:" + profile.email} value={profile.email} icon={Mail} label="email" />
          <ContactLink href={"tel:" + profile.phone.replaceAll(" ", "")} value={profile.phone} icon={Phone} label="phone number" />
          <div className="contact-extra">
            <Socials />
            <a href={profile.resume} download><Download size={16} /> Download resume</a>
          </div>
        </div>
        <form onSubmit={submit}>
          <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
          <label>Name<input name="name" autoComplete="name" required disabled={sending} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required disabled={sending} /></label>
          <label>Message<textarea rows={5} name="message" required disabled={sending} /></label>
          <button type="submit" className="button primary" disabled={sending} aria-busy={sending}>
            {sending ? <>Sending… <Loader2 size={17} /></> : <>Send message <Send size={17} /></>}
          </button>
          <p role="status" className={status === "error" ? "form-error" : ""}>
            {status === "sent" && <><Check className="confirmed" size={17} aria-hidden="true" /> Thanks, your message has been sent.</>}
            {status === "error" && "I couldn’t receive your message. Please try again or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}
