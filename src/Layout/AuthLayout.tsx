import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-zinc-100">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[3fr_2fr]">

        {/* Left side - hidden on mobile, visible on lg+ */}
        <aside className="hidden lg:flex lg:flex-col p-8 xl:p-12 text-white" style={{ backgroundColor: '#000842' }}>
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="Venture" className="h-8 w-auto xl:h-9" />
            <span className="font-display text-xl xl:text-2xl font-bold tracking-tight">Venture</span>
          </div>
          <div className="mt-auto">
            <img src="/leftimage.svg" alt="" className="mb-6 xl:mb-8 w-full max-w-md mx-auto" />
            <div className="max-w-sm text-zinc-200">
              <p className="text-xs xl:text-sm uppercase tracking-[0.2em]">CRM Workspace</p>
              <p className="mt-3 text-xl xl:text-2xl font-semibold leading-snug">Run your notes, tasks, and team progress with a focused dashboard.</p>
            </div>
          </div>
        </aside>

        {/* Right side - full width on mobile */}
        <main className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:px-8 lg:px-6 xl:px-10">

          {/* Mobile logo - only visible below lg */}
          <div className="mb-6 flex items-center gap-2 lg:hidden">
            <img src="/logo.svg" alt="Venture" className="h-8 w-auto" />
            <span className="font-display text-xl font-bold tracking-tight">Venture</span>
          </div>

          <div className="w-full max-w-[420px]">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
};

export default AuthLayout;
