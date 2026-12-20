export function SectionTitle({
  label,
  title,
  align = "left",
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p data-reveal className="eyebrow">
        {label}
      </p>
      <h2 data-split className="mt-5 text-[clamp(2.6rem,6vw,5rem)] text-cream">
        {title}
      </h2>
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
