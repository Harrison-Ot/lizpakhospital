"use client";

import { useState, type FormEvent } from "react";

const topics = ["Service availability", "Directions & hours", "Planning a visit", "General enquiry"];

export function ContactComposer({ recipient, isDemo }: { recipient: string; isDemo: boolean }) {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isDemo || !recipient) {
      setStatus("This is a presentation preview. A verified Lizpak email address is needed before enquiries can be sent.");
      return;
    }
    const subject = encodeURIComponent(`Website enquiry: ${topic}`);
    const body = encodeURIComponent(`Topic: ${topic}\nName: ${name || "Not provided"}\nReply email: ${replyTo || "Not provided"}\n\n${message}`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with this message ready to review and send.");
  }

  return <section className="contact-composer" aria-labelledby="composer-title">
    <div className="composer-heading"><div><span className="composer-kicker">A guided message</span><h2 id="composer-title">What would you like to ask?</h2><p>Choose a topic, add a few details, and review your message before it opens in your email app.</p></div><span className="composer-mark" aria-hidden="true">01<br />—<br />04</span></div>
    <form onSubmit={handleSubmit}>
      <fieldset className="topic-fieldset"><legend>First, choose what this is about</legend><div className="topic-options">{topics.map((item,index)=><button type="button" className={`topic-option${topic === item ? " is-selected" : ""}`} aria-pressed={topic === item} key={item} onClick={() => setTopic(item)}><span>0{index+1}</span>{item}<b aria-hidden="true">↗</b></button>)}</div></fieldset>
      <div className="composer-fields"><label>Your name <span>optional</span><input autoComplete="name" value={name} onChange={(event)=>setName(event.target.value)} placeholder="How should we address you?" /></label><label>Email for a reply <span>optional</span><input type="email" autoComplete="email" value={replyTo} onChange={(event)=>setReplyTo(event.target.value)} placeholder="you@example.com" /></label></div>
      <label className="message-label">Your message<textarea required minLength={8} maxLength={1200} value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="For example: Could you confirm whether this service is available and what I should know before visiting?" rows={4} /><span className="message-counter">{message.length} / 1200</span></label>
      <div className="composer-preview"><span>MESSAGE PREVIEW</span><p><strong>{topic}</strong>{message ? ` · “${message}”` : " · Your message will appear here as you type."}</p></div>
      <p className="composer-privacy">Please don’t include symptoms, medical history, test results, identity numbers, or other private health information.</p>
      <div className="composer-submit"><button className="button button-dark" type="submit">Review & prepare message <span aria-hidden="true">↗</span></button><span>Your email app will handle sending.</span></div>
      {status && <p className="composer-status" role="status">{status}</p>}
    </form>
  </section>;
}
