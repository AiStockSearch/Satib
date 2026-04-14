import { render, screen } from '@testing-library/react-native';

import fixtures from './PaidServicesPromotionStepper.fixture';

describe('PaidServicesPromotionStepper.fixture', () => {
  it('renders active step scenario', () => {
    const Scenario = fixtures.StepActive;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-promotion-stepper')).toBeTruthy();
    expect(screen.getByText('Шаг 1: Выберите вид продвижения')).toBeTruthy();
  });

  it('renders long subtitle scenario', () => {
    const Scenario = fixtures.LongSubtitle;
    render(<Scenario />);
    expect(screen.getByText(/Шаг 1: Выберите подходящий формат продвижения/i)).toBeTruthy();
  });
});
