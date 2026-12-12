import React from "react";
import CrashScreen from "../lyria/CrashScreen.jsx";

export default class ErrorBoundary extends React.Component {
  state = { error: null, info: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.setState({ info });
    console.error("Crash:", error, info);
  }

  render() {
    if (this.state.error) return <CrashScreen error={this.state.error} info={this.state.info} />;
    return this.props.children;
  }
}
