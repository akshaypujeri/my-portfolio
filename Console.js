"use client";
import { useState } from "react";

const steps = [
  { cmd: "ping 10.10.0.1", out: "Reply from 10.10.0.1: time<1ms", ok: true, note: "Gateway answers. The local network and default route are fine." },
  { cmd: "nslookup dc-app.corp.local", out: "Address: 192.168.20.10", ok: true, note: "Name resolves. DNS is not the cause." },
  { cmd: "ping 192.168.20.10", out: "Request timed out.", ok: false, note: "Traffic dies between sites. Look at the tunnel." },
  { cmd: "show crypto ipsec sa", out: "pkts encaps: 0, pkts decaps: 0", ok: false, note: "Nothing matches the tunnel. The two crypto ACLs are not mirrors of each other." },
  { cmd: "access-list 110 permit ip 10.10.0.0 0.0.255.255 192.168.20.0 0.0.0.255", out: "Crypto ACL aligned on both peers.", ok: true, note: "Fix applied at the root, not the symptom." },
  { cmd: "ping 192.168.20.10", out: "Reply from 192.168.20.10: bytes=32", ok: true, note: "Tunnel passes traffic. Last step: write down cause and fix." },
];

export default function Console() {
  const [n, setN] = useState(0);
  const done = n >= steps.length;
  return (
    <div className="rounded-lg border border-line bg-panel shadow-lg">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="text-sm font-medium">Troubleshooting walkthrough</p>
        <p className="text-xs text-mute">From my Packet Tracer VPN lab</p>
      </div>
      <div className="min-h-[19rem] space-y-3 p-4 font-mono text-[13px] leading-relaxed" aria-live="polite">
        {n === 0 && <p className="text-mute">Symptom: users at Head Office cannot reach the Data Center. Run the checks one at a time.</p>}
        {steps.slice(0, n).map((s, i) => (
          <div key={i}>
            <p><span className="text-accent">$</span> {s.cmd}</p>
            <p className={s.ok ? "text-ok" : "text-bad"}>{s.out}</p>
            <p className="font-sans text-mute">{s.note}</p>
          </div>
        ))}
        {!done && <span className="cursor" aria-hidden="true" />}
      </div>
      <div className="flex gap-3 border-t border-line p-3">
        <button disabled={done} onClick={() => setN(n + 1)}
          className="rounded bg-accent px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
          {n === 0 ? "Run first check" : "Run next check"}
        </button>
        <button onClick={() => setN(0)} disabled={n === 0}
          className="rounded border border-line px-4 py-2 text-sm text-mute transition-colors hover:border-accent hover:text-fg disabled:opacity-40">
          Start over
        </button>
      </div>
    </div>
  );
}
