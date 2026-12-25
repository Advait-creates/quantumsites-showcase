import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <p className="mt-3 text-[#5c5146]">
        That address is not part of the QuantumSites showcase.
      </p>
      <Link href="/" className="mt-6 underline">
        Back to the showcase
      </Link>
    </main>
  );
}
