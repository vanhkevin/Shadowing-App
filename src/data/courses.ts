// The course follows the collection's speed: slow and medium collections get "Understand A2 English", natural-speed
// ones get "Natural speed". Both go on day after day (src/lib/course-plan.ts).
import { getCollection, type CollectionId } from "./collections";
import type { Level } from "./curated";
import { COURSE_DAYS, getCourseId, getDayVideos, type CourseDay } from "./course-a2";
import { COURSE_B1_DAYS, getB1DayVideos, getCourseB1Id } from "./course-b1";

export interface Course {
  level: "A2" | "B1";
  title: string;
  description: string;
  // The hand-picked first days; the rest of the course is built from the collection.
  days: CourseDay[];
  // The rest comes from this collection when the chosen one has too few videos with transcripts.
  fallbackCollection: CollectionId;
  // The rest starts with videos of this level.
  startLevel: Level;
  getId: (collection: CollectionId) => string;
  getVideos: (day: CourseDay, collection: CollectionId) => CourseDay["videos"];
}

const SPEAK_A2: Course = {
  level: "A2",
  title: "Understand A2 English",
  description:
    "For learners at about A2. One video a day: watch it, shadow the sentences you like, then mark it done. The course goes on as long as the collection has videos.",
  days: COURSE_DAYS,
  fallbackCollection: "sponge",
  startLevel: "A2",
  getId: getCourseId,
  getVideos: getDayVideos,
};

const NATURAL_B1: Course = {
  level: "B1",
  title: "Natural speed",
  description:
    "For B1 learners who lose track when real people talk fast. One video a day: watch it, shadow the sentences you like, then mark it done. The course goes on as long as the collection has videos.",
  days: COURSE_B1_DAYS,
  fallbackCollection: "bbc",
  startLevel: "B1",
  getId: getCourseB1Id,
  getVideos: getB1DayVideos,
};

export function getCourse(collection: CollectionId): Course {
  return getCollection(collection).speed === "natural" ? NATURAL_B1 : SPEAK_A2;
}
