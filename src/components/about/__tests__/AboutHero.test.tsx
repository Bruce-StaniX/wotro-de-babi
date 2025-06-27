
import { render } from '@testing-library/react';
import { screen } from '@testing-library/dom';
import { describe, it, expect } from 'vitest';
import AboutHero from '../AboutHero';

describe('AboutHero', () => {
  it('renders the hero section with correct content', () => {
    render(<AboutHero />);
    
    expect(screen.getByText('Wotro de Babi')).toBeInTheDocument();
    expect(screen.getByText(/première plateforme de réservation discrète/)).toBeInTheDocument();
    expect(screen.getByAltText('Wotro de Babi')).toBeInTheDocument();
  });

  it('displays the logo image with correct attributes', () => {
    render(<AboutHero />);
    
    const logo = screen.getByAltText('Wotro de Babi');
    expect(logo).toHaveAttribute('src', '/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png');
    expect(logo).toHaveClass('h-16', 'w-auto', 'object-contain');
  });
});
