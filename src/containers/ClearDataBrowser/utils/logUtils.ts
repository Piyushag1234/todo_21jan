// central logging for console.log
// Can be updated to use logging based on env etc.
// WHY?
// We want to log to users of Data Browser, error to help them debug
export const log = (message: string) => {
  console.error(message);
};
