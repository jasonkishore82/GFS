import { Component } from 'react';
import { welcomeHref } from '../lib/router.js';

// If a page fails to draw, this shows a way on instead of an empty screen. `place` is
// the page that is open: when it changes, the next page gets its own try.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(before) {
    if (this.state.failed && before.place !== this.props.place) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="wrap page">
        <h1>This page didn't open.</h1>
        <p className="muted">Your progress is still saved on this device.</p>
        <p>
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Try again
          </button>
        </p>
        <p>
          <a className="link" href={welcomeHref}>
            Go to the welcome page
          </a>
        </p>
      </main>
    );
  }
}
