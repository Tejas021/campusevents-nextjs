// Rendered (with a 403) when a logged-in user opens an edit page for an event they do not own.
export default function Forbidden() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Not allowed</h1>
      <p>Only the organiser can edit this event.</p>
    </div>
  );
}
