/** Only same-site paths are followed after sign-in: never an address on another site. */
export const safeNext = (n: string | null | undefined) => (n && n.startsWith("/") && !n.startsWith("//") && !n.includes("\\") ? n : "/account");
