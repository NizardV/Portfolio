import { OG_ALT, OG_SIZE, ogImage } from "@/lib/ogImage";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

const Image = () => ogImage("fr");
export default Image;
