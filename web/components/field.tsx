export default function Field({
  label,
  name,
  errors,
  ...props
}: { label: string; name: string; errors?: string[] } & React.ComponentProps<'input'>) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input name={name} {...props} className="mt-1 w-full rounded border px-3 py-2" />
      {errors?.map((e) => (
        <span key={e} className="block text-sm text-red-600">
          {e}
        </span>
      ))}
    </label>
  );
}
