export { addDays, easternDay, isDay } from '@mozabes/ygg-sports';

/** MLS seasons are calendar years: late February to the MLS Cup in December. */
export const seasonFor = (day: string): number => Number(day.slice(0, 4));
export const seasonLabel = (season: number): string => `${season} season`;
