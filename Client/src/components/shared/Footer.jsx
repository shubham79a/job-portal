import React from "react";
import { Link } from "react-router-dom";
import PageContainer from "./PageContainer";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <PageContainer className="py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-xs">
                JH
              </span>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Job<span className="text-[var(--brand-accent)]">Hunt</span>
              </span>
            </Link>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Connecting ambitious talent with teams that build the future.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/jobs" className="hover:text-foreground transition-colors">
              Jobs
            </Link>
            <Link to="/browse" className="hover:text-foreground transition-colors">
              Browse
            </Link>
          </div>

          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="https://www.facebook.com/profile.php?id=100041822179627"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg p-2 hover:bg-muted hover:text-foreground transition-colors"
              aria-label="Facebook"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.676 0H1.324C.593 0 0 .592 0 1.324v21.352C0 23.408.593 24 1.324 24H12.82V14.706H9.692v-3.578h3.128V8.408c0-3.1 1.893-4.787 4.657-4.787 1.325 0 2.463.1 2.794.144v3.238l-1.918.001c-1.503 0-1.794.715-1.794 1.762v2.31h3.587l-.468 3.578h-3.119V24h6.116C23.407 24 24 23.408 24 22.676V1.324C24 .592 23.407 0 22.676 0z" />
              </svg>
            </a>
            <a
              href="https://x.com/Shubham22142019"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg p-2 hover:bg-muted hover:text-foreground transition-colors"
              aria-label="X (Twitter)"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557a9.835 9.835 0 01-2.828.775 4.934 4.934 0 002.165-2.724 9.867 9.867 0 01-3.127 1.195 4.924 4.924 0 00-8.38 4.49A13.978 13.978 0 011.67 3.149 4.93 4.93 0 003.16 9.724a4.903 4.903 0 01-2.229-.616v.062a4.93 4.93 0 003.946 4.827 4.902 4.902 0 01-2.224.084 4.93 4.93 0 004.6 3.417A9.869 9.869 0 010 21.543a13.978 13.978 0 007.548 2.212c9.057 0 14.01-7.507 14.01-14.01 0-.213-.004-.425-.015-.636A10.012 10.012 0 0024 4.557z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/shubham-kumar-894799290/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg p-2 hover:bg-muted hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452H16.85v-5.569c0-1.327-.027-3.037-1.852-3.037-1.854 0-2.137 1.446-2.137 2.94v5.666H9.147V9.756h3.448v1.464h.05c.48-.91 1.653-1.871 3.401-1.871 3.634 0 4.307 2.39 4.307 5.498v5.605zM5.337 8.29c-1.105 0-2-.896-2-2 0-1.106.895-2 2-2 1.104 0 2 .895 2 2 0 1.104-.896 2-2 2zM7.119 20.452H3.553V9.756h3.566v10.696zM22.225 0H1.771C.791 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451c.979 0 1.771-.774 1.771-1.729V1.729C24 .774 23.205 0 22.225 0z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-border/70 pt-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} JobHunt. All rights reserved.
        </div>
      </PageContainer>
    </footer>
  );
};

export default Footer;
