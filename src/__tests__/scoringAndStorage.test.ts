import { describe, expect, it } from 'vitest';
import {
  calculateAccuracyFromRecords,
  calculateCompletedMissionStages,
  calculateOverallCompletion,
  computeKnowledgeReport,
  getRecommendedNextRoute,
} from '@/lib/scoring';
import {
  clearProgressState,
  createDefaultState,
  loadProgressState,
  normalizeState,
  saveProgressState,
  STORAGE_KEY,
} from '@/lib/storage';

describe('BUSCODE Persistence & Scoring Engine', () => {
  it('loads default state when localStorage is empty or corrupted', () => {
    expect(loadProgressState()).toEqual(createDefaultState());

    window.localStorage.setItem(STORAGE_KEY, '{broken-json');
    const recovered = loadProgressState();
    expect(recovered.briefingAccepted).toBe(false);
    expect(recovered.language).toBe('en');
  });

  it('persists progress and preserves language when clearing progress', () => {
    const state = createDefaultState('bn', 'basic');
    state.briefingAccepted = true;
    state.completedModules = ['transportation'];
    saveProgressState(state);

    const loaded = loadProgressState();
    expect(loaded.language).toBe('bn');
    expect(loaded.briefingAccepted).toBe(true);
    expect(loaded.completedModules).toEqual(['transportation']);

    const reset = clearProgressState(true);
    expect(reset.language).toBe('bn');
    expect(reset.briefingAccepted).toBe(false);
    expect(reset.completedModules).toEqual([]);
  });

  it('normalizes invalid module IDs safely', () => {
    const normalized = normalizeState({
      completedModules: ['transportation', 'unknown-mod', 'transportation'],
      language: 'invalid',
    });
    expect(normalized.completedModules).toEqual(['transportation']);
    expect(normalized.language).toBe('en');
  });

  it('computes accurate completion percentage, stages, and knowledge report', () => {
    const state = createDefaultState();
    expect(calculateOverallCompletion(state)).toBe(0);
    expect(getRecommendedNextRoute(state).path).toBe('/briefing');

    state.briefingAccepted = true;
    expect(getRecommendedNextRoute(state).path).toBe('/learn/transportation');

    state.completedModules = ['transportation', 'bus-system', 'journey'];
    state.exploredBusParts = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];
    state.simulator.completed = true;
    state.simulator.bestAccuracy = 90;
    state.behavior.completedScenarioIds = [
      'behavior-a',
      'behavior-b',
      'behavior-c',
      'behavior-d',
      'behavior-e',
    ];
    state.finalMission = {
      completed: true,
      score: 86,
      answers: {
        'fm-1': { selectedOptionId: 'fm1-b', isCorrect: true, conceptTag: 'Bus Line Identification' },
        'fm-2': { selectedOptionId: 'fm2-a', isCorrect: false, conceptTag: 'Route Direction' },
      },
      completedAt: '2026-11-29T00:00:00.000Z',
    };

    expect(calculateOverallCompletion(state)).toBe(100);
    expect(calculateCompletedMissionStages(state)).toBe(5);

    const report = computeKnowledgeReport(state);
    expect(report.knowledgeLevelCode).toBe('RANK 05');
    expect(report.conceptsMastered).toContain('Bus Line Identification');
    expect(report.conceptsNeedingRevision).toContain('Route Direction');
    expect(report.achievements.every((a) => a.unlocked)).toBe(true);
  });

  it('weights multi-attempt accuracy accurately', () => {
    const acc = calculateAccuracyFromRecords({
      q1: { isCorrect: true, attempts: 1 },
      q2: { isCorrect: true, attempts: 2 },
      q3: { isCorrect: false, attempts: 1 },
    });
    expect(acc).toBe(Math.round(((1 + 0.7 + 0) / 3) * 100));
  });
});
