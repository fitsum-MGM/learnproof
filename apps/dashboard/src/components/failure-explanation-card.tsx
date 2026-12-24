'use client';

import { useState } from 'react';
import type { FailureExplanationDto } from '@grader/shared';
import styles from './submission-detail.module.css';

export function FailureExplanationCard({ items }: { items: FailureExplanationDto[] }) {
  const [status, setStatus] = useState('');
  if (items.length === 0) return null;

  // One entry per source line: the first explanation is usually the root cause.
  const groups = new Map<string, FailureExplanationDto[]>();
  for (const item of items) {
    const key = `${item.file}:${item.line}`;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  const causes = [...groups.values()].flatMap((group) =>
    group[0] ? [{ ...group[0], count: group.length }] : [],
  );
  const related = (count: number) => (count > 1 ? ` ${count} failed checks point here.` : '');

  async function copy() {
    const text = causes
      .map((i) => `${i.file}, line ${i.line}: ${i.explanation}\nPractise: ${i.practice}`)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed. Select the text instead.');
    }
  }

  return (
    <section className={styles.section} aria-labelledby="why-failed-heading">
      <div className={styles.sectionHeader}>
        <h2 id="why-failed-heading" className={styles.sectionTitle}>
          Why did I fail?
        </h2>
      </div>
      <p className={styles.mutedText}>
        AI draft. Check it before sending. It does not affect the score.
      </p>
      <ul>
        {causes.map((i) => (
          <li key={`${i.testId}:${i.file}:${i.line}`}>
            <p>{i.explanation}</p>
            <p className={styles.mutedText}>
              {i.file}, line {i.line}. Practise: {i.practice}.{related(i.count)}
            </p>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => void copy()}>
        Copy for student
      </button>{' '}
      <span role="status">{status}</span>
    </section>
  );
}
