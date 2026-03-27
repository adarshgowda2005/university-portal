import { KnowledgeNetwork } from "@/components/KnowledgeNetwork";

export default function AcademicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* BACKGROUND: Extracted completely outside the animated page wrapper.
          The Next.js rendering order is: Layout → Template → Page.
          Since this sits in the Layout, it renders OUTSIDE the Framer Motion
          template, breaking free from any transform/filter containing block. */}
      <div style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -50,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        <KnowledgeNetwork />
      </div>

      {/* CONTENT: Transparent wrapper so the fixed background shows through */}
      <div style={{ position: 'relative', zIndex: 1, background: 'transparent' }}>
        {children}
      </div>
    </>
  );
}
