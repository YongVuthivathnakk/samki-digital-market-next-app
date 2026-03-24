import { LeaveIcon } from "@sanity/icons";

export function StudioLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <LeaveIcon
        style={{ fontSize: 22, color: "#059669" }}
      />
      <span
        style={{
          fontWeight: 700,
          fontSize: 15,
          color: "#059669",
          letterSpacing: "-0.025em",
        }}
      >
        Samki
      </span>
    </div>
  );
}
