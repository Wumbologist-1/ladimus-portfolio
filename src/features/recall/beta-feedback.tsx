"use client";
import { useState } from "react";
import { betaIdentity } from "./beta-release";
import { profile } from "@/config/site";
import styles from "./beta.module.css";

export function BetaFeedback() {
  const [category, setCategory] = useState("General feedback");
  const [device, setDevice] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const body = `Category: ${category}\nDevice / Android version (optional): ${device}\nApp version: Recall ${betaIdentity.version} / Build ${betaIdentity.build}\n\nFeedback / reproduction steps:\n${message}\n\nPlease include only synthetic or redacted details. Attachments are optional; never send vault contents, private photos or passwords.`;
  const fullHref = `mailto:${profile.email}?subject=${encodeURIComponent(`Recall Build ${betaIdentity.build} beta — ${category}`)}&body=${encodeURIComponent(body)}`;
  const needsCopy = fullHref.length > 1800;
  const href = needsCopy
    ? `mailto:${profile.email}?subject=${encodeURIComponent(`Recall Build ${betaIdentity.build} beta — ${category}`)}&body=${encodeURIComponent("Please paste your copied feedback here before sending.")}`
    : fullHref;
  return (
    <div className={styles.feedback}>
      <h3>Tell us what could be better.</h3>
      <p>
        No GitHub account needed. Prepare an email below, then review and send
        it in your email app.
      </p>
      <label>
        Feedback category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General feedback</option>
          <option>Bug report</option>
          <option>Feature suggestion</option>
        </select>
      </label>
      <label>
        Device and Android version <span>(optional)</span>
        <input
          value={device}
          maxLength={160}
          onChange={(e) => setDevice(e.target.value)}
          autoComplete="off"
          placeholder="For example, Galaxy Z Fold 7 · Android 16"
        />
      </label>
      <label>
        Feedback or steps to reproduce
        <textarea
          rows={4}
          value={message}
          maxLength={2500}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What happened? What did you expect?"
        />
      </label>
      {needsCopy && (
        <p className={styles.caption}>
          For longer feedback, choose Copy email &amp; feedback first, then
          paste it into your email. The email link stays short for
          compatibility.
        </p>
      )}
      <div className={styles.actions}>
        <a
          className={styles.primary}
          href={href}
          onClick={() =>
            setStatus(
              "Your email app will handle sending. If it did not open, copy the address and your message below.",
            )
          }
        >
          Open feedback email
        </a>
        <button
          className={styles.secondary}
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                `${profile.email}\n\n${body}`,
              );
              setStatus(
                "Address and feedback copied. Paste them into your email app.",
              );
            } catch {
              setStatus(
                "Copy was unavailable. Select the email address and your message manually.",
              );
            }
          }}
        >
          Copy email &amp; feedback
        </button>
      </div>
      <p role="status" className={styles.caption}>
        {status}
      </p>
      <p className={styles.caption}>
        Or email{" "}
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent(`Recall Build ${betaIdentity.build} beta feedback`)}`}
        >
          {profile.email}
        </a>
        . Nothing is submitted by this page; your entries stay in this tab until
        you choose an email or copy action. Email includes your sender identity
        and passes through ordinary email systems. Only share what you choose.
        Optional diagnostic attachments belong in your email and must be
        synthetic or redacted. Never include private vault contents, photographs
        or passwords.
      </p>
    </div>
  );
}
