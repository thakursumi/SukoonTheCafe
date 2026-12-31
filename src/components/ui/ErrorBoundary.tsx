import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error captured cleanly by boundary fallback without crashing the full app.
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback
      return (
        <section className="paper inner-page" role="alert">
          <div className="wrap">
            <h1>Something went wrong</h1>
            <p className="reading">We could not render this section right now. Refresh the page or return home.</p>
            <div className="actions">
              <a className="text-link" href="/">Back to Sukoon <span aria-hidden="true">↗</span></a>
              <button
                type="button"
                className="text-link button-reset"
                onClick={() => window.location.reload()}
              >
                Reload page
              </button>
            </div>
          </div>
        </section>
      )
    }
    return this.props.children
  }
}
