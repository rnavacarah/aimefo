const EXTENSION_MAP: Record<string, string[]> = {
  transcript: [".txt", ".pdf", ".doc", ".docx"],
  questionnaire: [".doc", ".docx"],
  supporting: [".txt", ".pdf", ".doc", ".docx"],
};

export type UploadCategory = keyof typeof EXTENSION_MAP;

export function getAllowedExtensions(category: UploadCategory): string[] {
  return EXTENSION_MAP[category];
}

export function isAllowedExtension(
  filename: string,
  category: UploadCategory,
): boolean {
  const ext = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  return getAllowedExtensions(category).includes(ext);
}

export function canGenerate(input: {
  hasTranscript: boolean;
  hasQuestionnaire: boolean;
}): boolean {
  return input.hasTranscript && input.hasQuestionnaire;
}
