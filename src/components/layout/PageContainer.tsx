import type { ReactNode } from "react";

/** Constrains page content width and provides consistent page padding. */
export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 px-5 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </main>
  );
}
