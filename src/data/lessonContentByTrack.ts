import { getLessonContent, LessonContent } from "@/data/lessonContent";
import { Chapter, Exercise, getTrack } from "@/data/lessonTracks";
import { getAdvancedLessonContent } from "@/data/advancedLessonContent";

export type LessonTrack = "beginner" | "advanced";
type Lang = "python" | "c" | "cpp";

const asLanguage = (language: string): Lang => {
  const l = language.toLowerCase();
  if (l === "c") return "c";
  if (l === "c++" || l === "cpp") return "cpp";  // Handle both "c++" and "cpp"
  if (l === "python") return "python";
  return "python";
};

export function getLessonContentByTrack(
  language: string,
  track: LessonTrack,
  chapter: number,
  exercise: number
): LessonContent | undefined {
  const lang = asLanguage(language);

  if (track === "beginner") {
    return getLessonContent(lang, chapter, exercise);
  }

  // Use the rich advanced lesson content
  return getAdvancedLessonContent(lang, chapter, exercise);
}
