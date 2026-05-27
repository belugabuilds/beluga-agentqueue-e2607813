import "./globals.css";
export const metadata = { title: "AgentQueue", description: "A lightweight dashboard for planning, tracking, and comparing parallel AI coding agent tasks across your projects." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
