interface ToastProps {
  message: string;
  show: boolean;
}

export function Toast({ message, show }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 border border-term-primary bg-term-bg px-4 py-2 text-term-primary shadow-[0_0_12px_rgba(51,255,0,0.5)] transition-opacity duration-200 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {show ? message : ''}
    </div>
  );
}
