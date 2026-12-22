import { Component, type ErrorInfo, type ReactNode } from "react";

declare global {
  interface Window {
    /** Set in index.html: refreshes the code files and reloads. False when it has given up. */
    __gcRecover?: () => boolean;
    __gcRecovering?: boolean;
  }
}

const MISSING_FILE = /dynamically imported module|importing a module script failed|unable to preload css|module script/i;

/** Without this, any error while drawing a page leaves the whole screen blank. */
export class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean; recovering: boolean }> {
  state = { failed: false, recovering: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page error:", error, info.componentStack);
    if (window.__gcRecovering || (MISSING_FILE.test(String(error?.message)) && window.__gcRecover?.())) {
      this.setState({ recovering: true });
    }
  }

  render() {
    const { failed, recovering } = this.state;
    if (!failed) return this.props.children;
    return (
      <main role="alert" className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
        {recovering ? (
          <>
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent" />
            <p className="mt-5 text-text-muted">Loading the latest version of this page...</p>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold text-primary">This page did not load</h1>
            <p className="mt-3 max-w-md text-text-muted">
              Please reload it. Your quiz answers and any purchase are safe in this browser.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              Reload the page
            </button>
            <a href="/" className="mt-5 text-accent underline underline-offset-4">Go to the home page</a>
          </>
        )}
      </main>
    );
  }
}
