// Match state machine: title -> intro -> fight -> roundEnd -> (next round |
// matchEnd) -> rematch. Owns the round timer, round wins and the KO sequence.
import { ROUND_TIME, ROUNDS_TO_WIN } from './config.js';
import { resetFighter } from './fighter.js';

export const PHASE = {
  TITLE: 'title',
  INTRO: 'intro',
  FIGHT: 'fight',
  ROUND_END: 'roundEnd',
  MATCH_END: 'matchEnd',
  PAUSED: 'paused',
};

export function makeMatch(p1, p2) {
  return {
    phase: PHASE.TITLE,
    phaseFrame: 0,
    round: 1,
    timeLeft: ROUND_TIME,
    timeAcc: 0,
    winner: null,       // fighter who won the current round
    matchWinner: null,  // fighter who won the match
    koShown: false,
  };
}

export function startMatch(m, p1, p2) {
  m.phase = PHASE.INTRO;
  m.phaseFrame = 0;
  m.round = 1;
  m.timeLeft = ROUND_TIME;
  m.timeAcc = 0;
  m.winner = null;
  m.matchWinner = null;
  m.koShown = false;
  p1.roundsWon = 0;
  p2.roundsWon = 0;
  resetFighter(p1, 300, 1);
  resetFighter(p2, 1280 - 300 - 74, -1);
}

export function startRound(m, p1, p2) {
  m.phase = PHASE.INTRO;
  m.phaseFrame = 0;
  m.timeLeft = ROUND_TIME;
  m.timeAcc = 0;
  m.winner = null;
  m.koShown = false;
  const p1x = 300, p2x = 1280 - 300 - 74;
  resetFighter(p1, p1x, 1);
  resetFighter(p2, p2x, -1);
  p1.roundsWon = p1.roundsWon; // keep wins across rounds
  p2.roundsWon = p2.roundsWon;
}

function endRound(m, winner, loser) {
  m.phase = PHASE.ROUND_END;
  m.phaseFrame = 0;
  m.winner = winner;
  winner.roundsWon++;
  if (winner.roundsWon >= ROUNDS_TO_WIN) {
    m.matchWinner = winner;
  }
}

// Called every frame during FIGHT. Returns 'ko' | 'timeout' | null.
export function tickMatch(m, p1, p2) {
  if (m.phase !== PHASE.FIGHT) return null;
  m.timeAcc++;
  if (m.timeAcc >= 60) {
    m.timeAcc = 0;
    m.timeLeft--;
    if (m.timeLeft <= 0) {
      const winner = p1.health === p2.health ? (p1.meter >= p2.meter ? p1 : p2)
        : p1.health > p2.health ? p1 : p2;
      endRound(m, winner, winner === p1 ? p2 : p1);
      return 'timeout';
    }
  }
  if (p1.ko || p2.ko) {
    const winner = p1.ko ? p2 : p1;
    endRound(m, winner, winner === p1 ? p2 : p1);
    return 'ko';
  }
  return null;
}

// Advance the phase timers. Called every frame; returns true when the phase
// just changed, so the caller can play a sound or reset state.
export function tickPhase(m, p1, p2) {
  m.phaseFrame++;
  if (m.phase === PHASE.INTRO && m.phaseFrame >= 90) {
    m.phase = PHASE.FIGHT;
    m.phaseFrame = 0;
    return 'fight';
  }
  if (m.phase === PHASE.ROUND_END && m.phaseFrame >= 150) {
    if (m.matchWinner) {
      m.phase = PHASE.MATCH_END;
      m.phaseFrame = 0;
      return 'matchEnd';
    }
    m.round++;
    startRound(m, p1, p2);
    return 'round';
  }
  return null;
}
