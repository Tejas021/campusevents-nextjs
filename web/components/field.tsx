export default function Field({
  label,
  name,
  errors,
  ...props
}: { label: string; name: string; errors?: string[] } & React.ComponentProps<'input'>) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        name={name}
        aria-invalid={errors ? true : undefined}
        {...props}
        className="mt-1.5 h-10 w-full rounded-md border border-border-strong bg-background px-3 text-base transition-colors sm:text-sm hover:border-muted aria-invalid:border-danger"
      />
      {errors?.map((e) => (
        <span key={e} className="mt-1.5 block text-sm text-danger">
          {e}
        </span>
      ))}
    </label>
  );
}
