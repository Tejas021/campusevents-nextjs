// Route group layout: wraps /login and /register only. "(auth)" is not part of the URL.
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <>{children}</>;
}
