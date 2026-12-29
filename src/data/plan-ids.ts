// Speaking ticks of the 30-day plan live in course_progress: one row per day, under this course id and block.
// Kept apart from the plan's content, for the browser.
export const PLAN_COURSE_ID = "plan-30";
export const PLAN_SPEAK_BLOCK = "speak";
export const PLAN_DAYS = 30;

// The last day's talk is the first one again, so the learner can put the two side by side.
export const isRepeatDay = (day: number) => day === PLAN_DAYS;
