import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { BuscodeProvider } from '@/features/progress/BuscodeContext';
import { LearningPage } from '@/pages/LearningPage';

function renderLearning(initialRoute = '/learn/transportation') {
  return render(
    <BuscodeProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <Routes>
          <Route path="/learn/:stageId" element={<LearningPage />} />
          <Route path="/simulator" element={<div>Simulator Arrival</div>} />
        </Routes>
      </MemoryRouter>
    </BuscodeProvider>
  );
}

describe('Progressive Learning Engine & Bus Anatomy Explorer', () => {
  it('shows zero-knowledge grounding, handles incorrect retries, and advances on correct check', () => {
    renderLearning('/learn/transportation');

    expect(
      screen.getByRole('heading', { name: /Why Humans Move Between Places/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Zero-Knowledge Grounding/i)).toBeInTheDocument();

    const nextButton = screen.getByRole('button', { name: /^Next$/i });
    expect(nextButton).toBeDisabled();

    // Incorrect option displays educational feedback and keeps Next locked
    fireEvent.click(
      screen.getByRole('button', { name: /humans are biologically unable to walk/i })
    );
    expect(screen.getByText(/Re-examine Observation/i)).toBeInTheDocument();
    expect(nextButton).toBeDisabled();

    // Correct option unlocks Next
    fireEvent.click(
      screen.getByRole('button', { name: /vehicles preserve time and energy/i })
    );
    expect(screen.getByText(/Concept Verified/i)).toBeInTheDocument();
    expect(nextButton).toBeEnabled();

    fireEvent.click(nextButton);
    expect(
      screen.getByRole('heading', { name: /One Enormous Shared Moving Object/i })
    ).toBeInTheDocument();
  });

  it('allows inspecting interactive bus system hotspots in Module 02', () => {
    renderLearning('/learn/bus-system');

    expect(
      screen.getByRole('heading', { name: /Interactive Bus & Stop System Explorer/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/What you are observing is a bus stop/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Conductor/i })[0]);
    expect(
      screen.getByText(/A crew member who announces upcoming stops/i)
    ).toBeInTheDocument();
  });
});
