import { Icon, type IconName } from "@/components/Icon";

interface StatTileProps {
  label: string;
  value: string | number;
  icon?: IconName;
  // A .sk-* class for the icon colour; the brand colour without one.
  skill?: string;
}

// One number with its label, for Progress and the end of a session. Use inside a <dl>.
export function StatTile({ label, value, icon, skill }: StatTileProps) {
  return (
    <div className={`card flex items-center gap-3 p-4 ${skill ?? ""}`}>
      {icon && (
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${skill ? "bg-sk-soft text-sk" : "bg-brand-soft text-brand"}`}>
          <Icon name={icon} className="size-5" />
        </span>
      )}
      <div className="min-w-0">
        <dt className="text-xs font-semibold text-muted">{label}</dt>
        <dd className="text-xl font-extrabold leading-tight text-ink">{value}</dd>
      </div>
    </div>
  );
}
