
import { render } from '@testing-library/react';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ContactInfo from '../ContactInfo';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ContactInfo', () => {
  const renderWithRouter = (component: React.ReactElement) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  it('renders contact information correctly', () => {
    renderWithRouter(<ContactInfo />);
    
    expect(screen.getByText('Contactez-nous')).toBeInTheDocument();
    expect(screen.getByText('wotrodebabi@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('+225 0709156825')).toBeInTheDocument();
    expect(screen.getByText('Disponible 24h/24, 7j/7')).toBeInTheDocument();
  });

  it('navigates to home when CTA button is clicked', async () => {
    const user = userEvent.setup();
    renderWithRouter(<ContactInfo />);
    
    const ctaButton = screen.getByText('Commencer à réserver');
    await user.click(ctaButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('renders email and phone as clickable links', () => {
    renderWithRouter(<ContactInfo />);
    
    const emailLink = screen.getByRole('link', { name: 'wotrodebabi@gmail.com' });
    const phoneLink = screen.getByRole('link', { name: '+225 0709156825' });
    
    expect(emailLink).toHaveAttribute('href', 'mailto:wotrodebabi@gmail.com');
    expect(phoneLink).toHaveAttribute('href', 'tel:+2250709156825');
  });
});
