/** [longitude, latitude]: the order GeoJSON and Mapbox use. */
export type Coordinates = [longitude: number, latitude: number];

export type Bounds = [southWest: Coordinates, northEast: Coordinates];

export const isCoordinates = (value: unknown): value is Coordinates =>
  Array.isArray(value) &&
  value.length === 2 &&
  value.every((part) => typeof part === "number");

export const getBounds = (points: Coordinates[]): Bounds | undefined => {
  if (points.length === 0) {
    return undefined;
  }

  const longitudes = points.map(([longitude]) => longitude);
  const latitudes = points.map(([, latitude]) => latitude);

  return [
    [Math.min(...longitudes), Math.min(...latitudes)],
    [Math.max(...longitudes), Math.max(...latitudes)],
  ];
};
