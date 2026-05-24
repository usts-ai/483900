import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre Meetracers', () => {
  render(<App />);
  const title = screen.getAllByText(/Meetracers/i);
  expect(title.length).toBeGreaterThan(0);
});
