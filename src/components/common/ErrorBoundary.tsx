import React from 'react';
import { WarningCircle } from '@phosphor-icons/react';
import { Button } from '@/components/common/Button';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected telemetry fault',
    };
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.assign('/dashboard');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-[#07110E] text-[#F1F7F3] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#E57A6D]/35 bg-[#0B1713] p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#E57A6D]">
              <WarningCircle size={26} weight="duotone" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-widest">SYSTEM RECOVERY MODE</p>
            </div>
            <h1 className="text-xl font-semibold">Telemetry Signal Interrupted</h1>
            <p className="text-sm text-[#9CAFA5] leading-relaxed">
              An unexpected error occurred while rendering this module ({this.state.errorMessage}).
              Your saved mission progress remains intact.
            </p>
            <Button onClick={this.handleRecover} className="w-full">
              Return to Mission Control
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
