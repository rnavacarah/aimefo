import { describe, it, expect } from "vitest";
import {
  isAllowedExtension,
  getAllowedExtensions,
  canGenerate,
} from "./validation";

describe("isAllowedExtension", () => {
  it("accepts transcript formats", () => {
    expect(isAllowedExtension("meeting.txt", "transcript")).toBe(true);
    expect(isAllowedExtension("meeting.pdf", "transcript")).toBe(true);
    expect(isAllowedExtension("meeting.docx", "transcript")).toBe(true);
  });

  it("rejects invalid transcript formats", () => {
    expect(isAllowedExtension("meeting.xlsx", "transcript")).toBe(false);
  });

  it("accepts questionnaire formats only", () => {
    expect(isAllowedExtension("form.docx", "questionnaire")).toBe(true);
    expect(isAllowedExtension("form.pdf", "questionnaire")).toBe(false);
  });

  it("is case-insensitive for extensions", () => {
    expect(isAllowedExtension("meeting.TXT", "transcript")).toBe(true);
  });
});

describe("getAllowedExtensions", () => {
  it("returns extensions for each category", () => {
    expect(getAllowedExtensions("transcript")).toContain(".pdf");
    expect(getAllowedExtensions("questionnaire")).toEqual([".doc", ".docx"]);
  });
});

describe("canGenerate", () => {
  it("requires transcript and questionnaire", () => {
    expect(
      canGenerate({ hasTranscript: true, hasQuestionnaire: true }),
    ).toBe(true);
    expect(
      canGenerate({ hasTranscript: false, hasQuestionnaire: true }),
    ).toBe(false);
    expect(
      canGenerate({ hasTranscript: true, hasQuestionnaire: false }),
    ).toBe(false);
  });
});
