export const realtyMapQueryKeys = {
  markers: (bboxKey: string, subcategory: string, zoomBucket: number) =>
    ['map-markers', bboxKey, subcategory, zoomBucket] as const,
  point: (listingId: string) => ['map-point', listingId] as const,
};
