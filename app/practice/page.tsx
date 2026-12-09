"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PracticeRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/workflow");
  }, [router]);

  return (
    <main id="content" tabIndex={-1}>
      <section className="page-block">
        <div className="shell">
          <h1>Workflow</h1>
          <p className="page-note">
            Redirecting to{" "}
            <Link className="text-link" href="/workflow">
              Workflow
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
