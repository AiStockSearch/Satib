export const realtyMapQueryKeys = {
  markers: (bboxKey: string, categoryId: string, subcategory: string, zoomBucket: number) =>
    ['map-markers', bboxKey, categoryId, subcategory, zoomBucket] as const,
  categoryInitial: (categoryId: string) => ['map-markers-category-initial', categoryId] as const,
  point: (listingId: string) => ['map-point', listingId] as const,
};
