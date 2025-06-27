
import { render } from '@testing-library/react';
import { screen } from '@testing-library/dom';
import { describe, it, expect } from 'vitest';
import ValuesGrid from '../ValuesGrid';

describe('ValuesGrid', () => {
  it('renders all four value cards', () => {
    render(<ValuesGrid />);
    
    expect(screen.getByText('Discrétion Absolue')).toBeInTheDocument();
    expect(screen.getByText('Établissements Certifiés')).toBeInTheDocument();
    expect(screen.getByText('Service Personnalisé')).toBeInTheDocument();
    expect(screen.getByText('Qualité Garantie')).toBeInTheDocument();
  });

  it('displays correct descriptions for each value', () => {
    render(<ValuesGrid />);
    
    expect(screen.getByText(/Votre intimité est notre priorité/)).toBeInTheDocument();
    expect(screen.getByText(/Nous sélectionnons rigoureusement/)).toBeInTheDocument();
    expect(screen.getByText(/Notre équipe comprend les spécificités/)).toBeInTheDocument();
    expect(screen.getByText(/Chaque établissement est régulièrement/)).toBeInTheDocument();
  });
});
