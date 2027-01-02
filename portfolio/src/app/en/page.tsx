import { homeMetadata } from "@/lib/homeMetadata";

// Same page as "/": Portfolio reads the language from the address.
export { default } from "../page";

export const metadata = homeMetadata("en");
