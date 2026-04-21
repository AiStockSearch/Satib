export type ProfileSummaryProps = {
  name: string;
  rating: number; // например 4.9
  reviewsCount: number; // например 75
  onPressReviews?: () => void;
  testID?: string;
};

