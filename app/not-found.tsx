import Link from "next/link";

export default function NotFound() {
  return <section className="wrap"><h2>This page does not exist</h2><Link href="/" className="btn">Go home</Link></section>;
}
