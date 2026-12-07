export default function Field({
  label,
  name,
  errors,
  ...props
}: { label: string; name: string; errors?: string[] } & React.ComponentProps<'input'>) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input
        name={name}
        aria-invalid={errors ? true : undefined}
        {...props}
        className="input mt-1"
      />
      {errors?.map((e) => (
        <span key={e} className="mt-1.5 block text-sm font-medium text-danger">
          {e}
        </span>
      ))}
    </label>
  );
}
