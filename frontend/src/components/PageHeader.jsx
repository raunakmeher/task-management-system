function PageHeader({ label, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        {label ? (
          <p
            className="text-xs font-medium uppercase tracking-[0.18em]"
            style={{ color: "#A78D78" }}
          >
            {label}
          </p>
        ) : null}
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl" style={{ color: "#291C0E" }}>
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "#6E473B" }}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export default PageHeader;
