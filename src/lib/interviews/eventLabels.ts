/** How each recorded event reads in the firm's activity log and in the shared report. */
export const EVENT_LABEL: Record<string, string> = {
  started: "Started the test",
  left: "Left the test page / window",
  returned: "Came back",
  "fullscreen-exit": "Exited full screen",
  paste: "Tried to paste",
  copy: "Tried to copy",
  "time-up": "Time ran out",
  finished: "Submitted",
  "mcq-finished": "Finished the multiple-choice test",
  "practical-started": "Started the practical test",
  "practical-forfeited": "Did not start the practical within the break (forfeited)",
};
