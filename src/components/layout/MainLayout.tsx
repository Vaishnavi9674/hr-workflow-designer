import type { PropsWithChildren } from 'react';

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div style={{ minHeight: '100%', width: '100%' }}>
      {children}
    </div>
  );
}
