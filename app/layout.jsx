import "./style.css";

export const metadata = { title: "My Next.js site" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><div className="wrap"><header><b>My Next.js site</b><nav><a href="/">Home</a><a href="/about/">About</a></nav></header>{children}<footer>Built with Next.js, deployed on Xenkloud.</footer></div></body>
    </html>
  );
}
