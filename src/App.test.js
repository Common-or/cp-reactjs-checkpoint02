import { render, screen } from '@testing-library/react';
import App from './App';
import players from './players';

test('renders the page heading', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /fifa player cards/i })
  ).toBeInTheDocument();
});

test('renders a card for every player', () => {
  render(<App />);

  players.forEach((player) => {
    expect(screen.getByText(player.name)).toBeInTheDocument();
    expect(screen.getByText(player.team)).toBeInTheDocument();
    expect(screen.getByAltText(player.name)).toHaveAttribute(
      'src',
      player.image
    );
  });
});

test('shows the nationality, jersey number and age of every player', () => {
  render(<App />);

  players.forEach(({ nationality, jerseyNumber, age }) => {
    const details = new RegExp(`${nationality}\\s+${jerseyNumber}\\s+${age}`);
    expect(screen.getAllByText(details).length).toBeGreaterThan(0);
  });
});
