
import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error }>;
}

const DefaultFallback: React.FC<{ error: Error }> = ({ error }) => (
  <div className="p-8 text-center text-red-400 bg-gray-800 rounded-lg">
    <h2 className="text-xl font-bold mb-4">❌ Une erreur est survenue</h2>
    <p className="text-gray-300 mb-4">{error.message}</p>
    <button 
      onClick={() => window.location.reload()} 
      className="bg-[#F6B800] text-black px-4 py-2 rounded hover:bg-[#F6B800]/90"
    >
      Recharger la page
    </button>
  </div>
);

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('❌ ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      const FallbackComponent = this.props.fallback || DefaultFallback;
      return <FallbackComponent error={this.state.error} />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
