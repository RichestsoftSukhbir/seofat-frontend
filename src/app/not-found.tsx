export const metadata = { title: 'Page not found | SEOFAT' };

/** Kept free of the site shell on purpose: Next.js embeds this page in every other page. */
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeContent: 'center',
        gap: 20,
        padding: 24,
        color: '#fff',
        background: '#151923',
        font: '18px/1.6 system-ui, sans-serif',
      }}
    >
      <h1 style={{ margin: 0, fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1.1 }}>Page not found</h1>
      <p style={{ margin: 0 }}>The page you are looking for does not exist or has moved.</p>
      <p style={{ margin: 0 }}>
        <a href="/" style={{ color: '#b8fb3c' }}>
          Go to the home page
        </a>
      </p>
    </main>
  );
}
