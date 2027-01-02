// src/app/page.tsx
import Portfolio from "@/components/Portfolio";
import { homeMetadata } from "@/lib/homeMetadata";

export const metadata = homeMetadata("fr");

export default function Page() {
  return <Portfolio />;
}
