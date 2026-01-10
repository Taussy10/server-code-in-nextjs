"use client";

import { useRouter } from "next/compat/router";
import { useEffect } from "react";

export default function DebugPage() {
  const router = useRouter();

  useEffect(() => {
    console.log("Router object:", router);
    console.log("Pathname:", router?.pathname);
    console.log("Is ready:", router?.isReady);
  }, [router]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Router Debug</h1>
      <pre>{JSON.stringify(router, null, 2)}</pre>
    </div>
  );
}
