
import { render } from '@testing-library/react';
import { screen } from '@testing-library/dom';
import { describe, it, expect } from 'vitest';
import MissionCard from '../MissionCard';

describe('MissionCard', () => {
  it('renders the mission card with correct title and content', () => {
    render(<MissionCard />);
    
    expect(screen.getByText('Notre Mission')).toBeInTheDocument();
    expect(screen.getByText(/Wotro de Babi a été créé pour répondre/)).toBeInTheDocument();
  });

  it('displays the heart icon', () => {
    render(<MissionCard />);
    
    const heartIcon = screen.getByText('Notre Mission').previousSibling;
    expect(heartIcon).toBeInTheDocument();
  });
});
