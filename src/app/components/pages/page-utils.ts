export function parseInstructionContent(instructions: string) {
  const normalized = instructions.replace(/\r\n/g, "\n").trim();

  if (!normalized) {
    return { description: "", steps: [] as string[] };
  }

  const sections = normalized
    .split(/\n\s*\n/)
    .map((section) => section.trim())
    .filter(Boolean);

  if (sections.length === 1) {
    return { description: sections[0], steps: [sections[0]] };
  }

  return {
    description: sections[0],
    steps: sections.slice(1),
  };
}

export function getDifficultyStars(difficulty: string) {
  if (difficulty === "Easy") {
    return 1;
  }

  if (difficulty === "Medium") {
    return 2;
  }

  return 3;
}
