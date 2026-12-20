import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.doUnmock('@aervox/contracts');
  vi.resetModules();
});

it('delegates the course date to hosts with a calendar export', async () => {
  const label = vi.fn(() => '2027-01-01');
  vi.doMock('@aervox/contracts', () => ({ calendarDateLabel: label }));
  const { campusLocalDate } = await import('../src/domain/time.js');
  const instant = '2026-12-31T18:00:00Z';
  expect(campusLocalDate(instant, 'Asia/Shanghai')).toBe('2027-01-01');
  expect(label).toHaveBeenCalledWith(new Date(instant), 'Asia/Shanghai');
});

it('retains local midnight semantics on the pinned host without calendar support', async () => {
  vi.doMock('@aervox/contracts', () => ({ calendarDateLabel: undefined }));
  const { campusLocalDate } = await import('../src/domain/time.js');
  expect(campusLocalDate('2026-09-06T03:59:59.999Z', 'America/Santiago')).toBe('2026-09-05');
  expect(campusLocalDate(Date.parse('2026-09-06T04:00:00Z'), 'America/Santiago')).toBe('2026-09-06');
});
