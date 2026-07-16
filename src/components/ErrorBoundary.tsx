import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
    children: ReactNode
}

interface State {
    error: Error | null
}

// Without a boundary, a render-time error unmounts the whole React tree and
// leaves a blank page with no explanation. This catches those errors, logs
// them, and shows a recoverable fallback instead of failing silently.
export default class ErrorBoundary extends Component<Props, State> {
    state: State = { error: null }

    static getDerivedStateFromError(error: Error): State {
        return { error }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('Unhandled error in component tree:', error, info.componentStack)
    }

    handleReset = () => {
        this.setState({ error: null })
    }

    render() {
        if (this.state.error) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="bg-white rounded-xl shadow-sm p-6 max-w-md w-full text-center space-y-3">
                        <h1 className="text-lg font-semibold text-gray-800">Something went wrong</h1>
                        <p className="text-sm text-gray-500">
                            An unexpected error occurred while rendering the app.
                        </p>
                        <p className="text-xs text-gray-400 break-words">
                            {this.state.error.message}
                        </p>
                        <button
                            onClick={this.handleReset}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                        >
                            Try again
                        </button>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
