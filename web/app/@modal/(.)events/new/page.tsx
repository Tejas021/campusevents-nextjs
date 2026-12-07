// Without this, the dynamic (.)events/[id] interceptor also matches /events/new on client nav and renders Not found.
export default function NewEventNoModal() {
  return null;
}
