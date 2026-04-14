import { render, screen } from '@testing-library/react-native';

import fixtures from './TopDaysModal.fixture';

describe('TopDaysModal.fixture', () => {
  it('renders selected 3 days scenario', () => {
    const Scenario = fixtures.OpenSelected3Days;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-promotion-top-days-modal')).toBeTruthy();
    expect(screen.getByTestId('paid-services-promotion-top-days-choice-3')).toBeTruthy();
  });

  it('renders long list scenario with 30 days option', () => {
    const Scenario = fixtures.OpenLongOptionsList;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-promotion-top-days-choice-30')).toBeTruthy();
  });

  it('renders no-selected scenario and still shows options', () => {
    const Scenario = fixtures.OpenNoSelected;
    render(<Scenario />);
    expect(screen.getByTestId('paid-services-promotion-top-days-choice-7')).toBeTruthy();
  });
});
