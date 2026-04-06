"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export default function HomePage() {
  const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/";
  const companyUrl = "https://datavistasolutions.com/";
  const logoPath = "/assets/images/datavista-logo.png";
  const [fullName, setFullName] = useState("");
  const [certificateCode, setCertificateCode] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const isDisabled = useMemo(() => {
    return !fullName || !certificateCode || !mobileNumber || !email || loading;
  }, [certificateCode, email, fullName, loading, mobileNumber]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          certificateCode,
          mobileNumber,
          email,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch {
      setResult({
        verified: false,
        message: "Unable to connect to server. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="top-bar">
        <div className="brand">
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-link"
            aria-label="Visit DataVista Solutions website"
          >
            <Image
              src={logoPath}
              alt="DataVista Solutions"
              width={210}
              height={66}
              priority
              className="brand-logo"
            />
            <div>
              <h1>DataVista Solutions</h1>
              <p>Certificate Verification Portal</p>
            </div>
          </a>
        </div>
      </header>

      <a
        className="linkedin-btn linkedin-top"
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit DataVista Solutions on LinkedIn"
      >
        <span className="linkedin-icon">in</span>
        <span>Follow Us</span>
      </a>

      <section className="content-wrap">
        <article className="verify-card">
          <p className="crumb">Home / Verify</p>
          <form onSubmit={handleSubmit} className="verify-form">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <label htmlFor="certificateCode">Student ID / Certificate Code</label>
            <input
              id="certificateCode"
              type="text"
              placeholder="DVS-2026-XXX"
              value={certificateCode}
              onChange={(e) => setCertificateCode(e.target.value)}
            />

            <div className="grid-2">
              <div>
                <label htmlFor="mobileNumber">Mobile Number</label>
                <input
                  id="mobileNumber"
                  type="tel"
                  placeholder="9876543210"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" disabled={isDisabled}>
              {loading ? "Verifying..." : "Verify Certificate"}
            </button>
          </form>

          {result && (
            <div className={`result ${result.verified ? "ok" : "not-ok"}`}>
              <strong>{result.verified ? "Verified" : "Not Verified"}</strong>
              <p>{result.message}</p>
              {result.verified && result.data && (
                <ul>
                  <li>Name: {result.data.fullName}</li>
                  <li>Code: {result.data.certificateCode}</li>
                  {result.data.courseName && <li>Course: {result.data.courseName}</li>}
                  {result.data.issuedOn && <li>Issued On: {result.data.issuedOn}</li>}
                </ul>
              )}
            </div>
          )}
        </article>
      </section>

      <a
        className="linkedin-btn linkedin-float"
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open LinkedIn Page"
      >
        <span className="linkedin-icon">in</span>
      </a>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-left">
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-brand-link"
              aria-label="Visit DataVista Solutions website"
            >
              <Image
                src={logoPath}
                alt="DataVista Solutions"
                width={38}
                height={38}
                className="footer-logo"
              />
              <p>
                <strong>DataVista Solutions</strong>
                <span>© 2026 All rights reserved</span>
              </p>
            </a>
          </div>
          <div className="footer-right">Need help? Contact us at support@datavistasolutions.in</div>
        </div>
      </footer>
    </main>
  );
}
