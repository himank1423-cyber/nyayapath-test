import { Component } from 'react'
import { RotateCcw, ShieldAlert } from 'lucide-react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRecover = () => {
    this.setState({ hasError: false })
    window.location.hash = '#/'
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-canvas px-4 py-12">
          <div className="max-w-md w-full rounded-2xl bg-surface border border-line shadow-editorial p-8 text-center space-y-5">
            <div className="w-12 h-12 rounded-xl bg-caution-soft border border-caution-line flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6 text-caution" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="font-serif text-[1.6rem] font-medium text-ink">
                Something interrupted this view
              </h1>
              <p className="text-[0.94rem] text-ink-muted leading-relaxed">
                Your saved browser notes were not sent anywhere. Reload to return safely to NyayaPath, or call Helpline <strong className="text-ink tabular-nums">15100</strong> for immediate assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleRecover}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Return to Home</span>
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
