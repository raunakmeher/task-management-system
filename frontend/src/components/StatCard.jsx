function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="tf-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em]" style={{ color: "#A78D78" }}>
            {title}
          </p>
          <p className="mt-2 text-3xl font-semibold" style={{ color: "#291C0E" }}>
            {value}
          </p>
        </div>
        {Icon ? (
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: "#E1D4C2", color: "#6E473B", border: "1px solid #BEB5A9" }}
          >
            <Icon size={20} strokeWidth={2} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default StatCard;
