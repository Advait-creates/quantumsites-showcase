import Link from "next/link";

export default function SiteNotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="text-3xl font-semibold">Business site not found</h1>
      <p className="mt-3 text-zinc-600">
        That standalone page is not in the QuantumSites collection.
      </p>
      <Link href="/" className="mt-6 underline">
        Return to the showcase
      </Link>
    </main>
  );
}
