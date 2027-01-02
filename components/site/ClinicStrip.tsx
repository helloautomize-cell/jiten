import type { CSSProperties } from "react";
import { site } from "@/lib/site-config";

/* The three clinics with address and hours, read from site-config. */
export default function ClinicStrip() {
  return (
    <div className="wh">
      {site.clinics.map((c, i) => (
        <div className="rv" style={{ "--d": `${i * 0.06}s` } as CSSProperties} key={c.id}>
          <small className="eye" style={{ marginBottom: "12px" }}>{c.area}</small>
          <h3>{c.name}</h3>
          <p>{c.address}</p>
          <div className="hrs">{c.hours}</div>
        </div>
      ))}
    </div>
  );
}
