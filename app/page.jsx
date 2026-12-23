export default function Home() {
  return (
    <>
      <section className="hero"><h1>Next.js, exported and live.</h1><p>Edit app/page.jsx, push to GitHub, and it's live. Pull requests get preview links.</p></section>
      <section className="grid">
        <div className="card"><h3>App Router</h3><p>Pages and layouts in the app folder.</p></div>
        <div className="card"><h3>Static export</h3><p>Fast HTML served from Xenkloud.</p></div>
        <div className="card"><h3>Previews</h3><p>Every pull request gets its own link.</p></div>
      </section>
    </>
  );
}
