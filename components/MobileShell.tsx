import type { ReactNode } from "react";

interface MobileShellProps {
  children: ReactNode;
}

export function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center sm:py-6 sm:px-4">
      <div className="w-full min-h-dvh bg-white sm:max-w-[430px] sm:min-h-[844px] sm:rounded-[32px] sm:shadow-[0_20px_60px_rgba(11,67,230,0.12)] sm:border sm:border-[#E4ECFF] flex flex-col relative overflow-x-clip">
        {children}
      </div>
    </div>
  );
}
