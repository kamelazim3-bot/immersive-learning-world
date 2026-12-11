import { describe, expect, it } from 'vitest';
import { cases, accuracy, pointsForAnswer, ecgPath } from '../lib/ecg-game';
describe('ECG learning rules',()=>{
 it('awards 100 for correct answers, 50 with a hint, and zero for errors',()=>{expect(pointsForAnswer(true,false)).toBe(100);expect(pointsForAnswer(true,true)).toBe(50);expect(pointsForAnswer(false,false)).toBe(0);expect(pointsForAnswer(false,true)).toBe(0);});
 it('calculates accuracy only from answered questions',()=>{expect(accuracy(2,3)).toBe(67);expect(accuracy(0,0)).toBe(0);});
 it('calculates a regular rate with four large boxes as 75',()=>{const q=cases[0]?.questions[0];expect(q?.choices[q.answer]).toBe('75 פעימות בדקה');});
 it('uses synchronized cardioversion for unstable monomorphic VT with a pulse',()=>{const q=cases.find(c=>c.id==='vt')?.questions[2];expect(q?.choices[q.answer]).toContain('מסונכרן');});
 it('keeps each educational question answer in its choices',()=>{for(const c of cases)for(const q of c.questions){expect(q.choices[q.answer]).toBeTruthy();expect(q.explanation.length).toBeGreaterThan(20);}});
 it('draws distinct deterministic rhythm illustrations',()=>{expect(ecgPath('af')).not.toBe(ecgPath('sinus'));expect(ecgPath('sinus')).toBe(ecgPath('sinus'));expect(ecgPath('vt')).not.toContain('NaN');});
});
