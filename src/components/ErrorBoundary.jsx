import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <main className="container standalone">
        <h1>Something went wrong</h1>
        <p>The portfolio couldn’t load. Reload the page to try again.</p>
        <button className="button primary" onClick={() => window.location.reload()}>Reload</button>
      </main>;
    }
    return this.props.children;
  }
}