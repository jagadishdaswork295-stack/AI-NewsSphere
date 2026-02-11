export function getImpactTags(text: string): string[] {
  const t = text.toLowerCase();
  const tags: string[] = [];

  const economic = ["jobs", "layoff", "investment", "market", "revenue"];
  const social = ["ethics", "privacy", "misinformation", "society", "bias"];
  const tech = ["model", "algorithm", "ai", "llm", "breakthrough"];

  if (economic.some(w => t.includes(w))) tags.push("Economic");
  if (social.some(w => t.includes(w))) tags.push("Social");
  if (tech.some(w => t.includes(w))) tags.push("Technological");

  if (tags.length === 0) tags.push("General");

  return tags;
}
