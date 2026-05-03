"use client";

import "./globals.css";
import "aos/dist/aos.css";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import Link from "next/link";

import AOSInit from "./components/AOSInit";

const theme = createTheme({
  palette: {
    primary: { main: "#0f172a" },
    secondary: { main: "#f59e0b" }
  },
  typography: {
    fontFamily: "Poppins, sans-serif"
  }
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        {/* ✅ MUI FIX (IMPORTANT) */}
        <ThemeProvider theme={theme}>
          <CssBaseline />

          {/* AOS INIT */}
          <AOSInit />

          {/* HEADER */}
          <div id="header">
            <div className="clearfix">

              <div className="logo">
                <Link href="/">
                  <img src="/images/logo.png" height="52" />
                </Link>
              </div>

              <ul className="navigation">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/posts">Blog</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>

            </div>
          </div>

          {/* PAGE CONTENT */}
          <div id="contents">
            {children}
          </div>

          {/* FOOTER */}
          <div id="footer">
            <div className="clearfix">

              <div className="section">
                <h4>Latest News</h4>
                <p>Latest updates from our firm</p>
              </div>

              <div className="section contact">
                <h4>Contact Us</h4>
                <p><span>Phone:</span> +91 XXXXXXXX</p>
                <p><span>Email:</span> your@email.com</p>
              </div>

              <div className="section">
                <h4>Message</h4>
                <p>Contact us for services</p>
              </div>

            </div>
          </div>

        </ThemeProvider>
      </body>
    </html>
  );
}