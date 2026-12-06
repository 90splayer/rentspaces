const variants = {
  card: "c_fill,w_640,h_440,f_auto,q_auto",
  large: "c_limit,w_1600,f_auto,q_auto",
  thumb: "c_fill,w_240,h_170,f_auto,q_auto",
} as const;
export function imageUrl(cloudName: string | undefined, storageKey: string, variant: keyof typeof variants): string | null {
  if (!cloudName) return null;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${variants[variant]}/${storageKey}`;
}
