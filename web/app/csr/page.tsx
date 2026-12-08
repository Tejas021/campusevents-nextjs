import type { Metadata } from "next";
import ClientEvents from "./client-events";

export const metadata: Metadata = { title: "CSR demo" };

// CSR demo: this page is a static shell. The list is fetched by the browser, straight from Express,
// one page at a time. Proof: the Network tab shows calls to :4000, and the web terminal prints no
// [web → api] line for them; only the API terminal logs them.
export default function CsrDemoPage() {
  return (
    <div className="space-y-6">
      <h1 className="headline text-6xl">CSR demo</h1>
      <p className="text-muted">
        The browser calls the API directly. Use it for data that is public, large, or changes while
        you are on the page. View Source shows no event titles: they arrive after the JavaScript runs.
      </p>
      <ClientEvents />
    </div>
  );
}
