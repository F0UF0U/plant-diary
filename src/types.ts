export type Plant = {
  id: string;
  name: string;
  place: string;
  everyDays: number;
  lastWatered: number; // milliseconds, from Date.now()
  photoUri: string;
};

const DAY = 24 * 60 * 60 * 1000;

export function needsWater(plant: Plant): boolean {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY;
}
