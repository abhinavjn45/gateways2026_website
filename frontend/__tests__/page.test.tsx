import { render, screen } from '@testing-library/react';
import Home from '../app/page';

describe('Home Page', () => {
  it('renders without crashing and displays start instructions', () => {
    render(<Home />);
    
    // Check if the heading exists
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/To get started, edit the page.tsx file/i);

    // Check if 'Deploy Now' link exists
    const deployLink = screen.getByText(/Deploy Now/i);
    expect(deployLink).toBeInTheDocument();
  });
});
