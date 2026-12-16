import { Component } from 'react'
import type { ReactNode } from 'react'

export default class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <main className="min-h-screen center p-8"><div className="text-center max-w-md"><h1 className="text-2xl mb-4">Let's reopen Reflash.</h1><p className="mb-6">This screen could not load. A new version may be available, or the server may be waking up.</p><button className="btn-primary" onClick={() => window.location.reload()}>Reload the app</button></div></main>
    return this.props.children
  }
}
