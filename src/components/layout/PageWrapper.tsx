import { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <div className={`bg-bg-primary pt-32 pb-24 min-h-screen ${className}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {children}
      </div>
    </div>
  );
}
