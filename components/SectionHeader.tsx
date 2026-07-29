interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-16 max-w-3xl px-6 text-center">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-[#B08D57]">
        {eyebrow}
      </p>

      <h2 className="mb-6 text-4xl font-serif leading-tight text-white md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-300">
          {description}
        </p>
      )}
    </div>
  );
}