/* Returns a 1-based array of 27 pieces */
export const buildInitialArray = () => {
  return Array.from({ length: 27 }, (_, i) => i + 1);
};
