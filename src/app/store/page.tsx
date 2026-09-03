"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// The Store section has been replaced by Automation Solutions.
// This route is kept only to send existing links/bookmarks to the new page.
export default function StoreRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/automation-solutions");
  }, [router]);

  return (
    <section className="compact-section relative pt-32">
      <div className="container-x py-24 text-center">
        <p className="text-2xl font-semibold">This page has moved.</p>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          The Botbruz Store is now{" "}
          <Link href="/automation-solutions" className="underline">
            Automation Solutions
          </Link>
          . Redirecting you now…
        </p>
      </div>
    </section>
  );
}
