import Link from 'next/link';
export default function UpgradePage() {
  return <section className="rounded-xl border bg-card p-6"><h1 className="text-2xl font-semibold">Demo access</h1><p className="mt-2 text-muted-foreground">All sample modules are available without a subscription. Billing is not part of this prototype.</p><Link className="mt-4 inline-block underline" href="/dashboard">Return to overview</Link></section>;
}
