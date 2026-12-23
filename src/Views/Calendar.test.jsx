import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import Calendar from './Calendar';

describe('Calendar view', () => {
  it('renders heading and the Google Calendar embed', () => {
    render(<Calendar />);
    expect(screen.getByText('Future Events')).toBeInTheDocument();
    expect(screen.getByTitle('ISF events calendar')).toHaveAttribute(
      'src',
      expect.stringContaining('https://calendar.google.com/calendar/embed')
    );
  });
});

