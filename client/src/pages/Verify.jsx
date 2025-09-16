import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../lib/api";

export default function Verify() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) { setStatus("missing"); return; }
    (async () => {
      try {
        const res = await api.get("/auth/verify", { params: { token } });
        // If backend responded with HTML (proxy to backend), show generic success
        setStatus("ok");
      } catch (e) {
        setStatus("error");
      }
    })();
  }, [searchParams]);

  return (
    <div className="page max-w-xl mx-auto p-6">
      {status === "verifying" && <div>Verifying your email...</div>}
      {status === "ok" && <div><h2>Email verified</h2><p>Your account is verified — <Link to="/login">click to login</Link>.</p></div>}
      {status === "missing" && <div>Missing token in URL.</div>}
      {status === "error" && <div>Verification failed or link expired.</div>}
    </div>
  );
}
