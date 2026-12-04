import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Chip, GlassCard } from '@/components/ui';
import type { MoodEntry } from '@/features/mood/types';
import { buildMoodSeries, calculateGentleStreak } from '@/features/mood/utils/moodStats';

interface MoodGraphCardProps {
  entries: readonly MoodEntry[];
  className?: string;
}

const CHART_WIDTH = 560;
const CHART_HEIGHT = 170;
const PAD_LEFT = 34;
const PAD_RIGHT = 14;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;

export function MoodGraphCard({ entries, className }: MoodGraphCardProps) {
  const { t, i18n } = useTranslation();
  const [days, setDays] = useState<7 | 30>(7);

  const series = buildMoodSeries(entries, days, i18n.language);
  const streak = calculateGentleStreak(entries);

  const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const pointsWithCoords = series.map((point, index) => {
    const x =
      series.length <= 1
        ? PAD_LEFT + plotWidth / 2
        : PAD_LEFT + (index / (series.length - 1)) * plotWidth;
    const y = point.value === null ? null : PAD_TOP + ((5 - point.value) / 4) * plotHeight;
    return { ...point, x, y };
  });

  const activeCoords = pointsWithCoords.filter(
    (point): point is typeof point & { y: number } => point.y !== null,
  );

  const polylinePoints = activeCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <GlassCard className={className}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-ink">{t('mood.graph.title')}</h2>
          <Badge variant="info">
            {streak > 0 ? t('mood.graph.streak', { count: streak }) : t('mood.graph.noStreak')}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Chip
            selected={days === 7}
            onClick={() => {
              setDays(7);
            }}
          >
            {t('mood.graph.days7')}
          </Chip>
          <Chip
            selected={days === 30}
            onClick={() => {
              setDays(30);
            }}
          >
            {t('mood.graph.days30')}
          </Chip>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="mt-4 text-sm text-ink-muted">{t('mood.graph.empty')}</p>
      ) : (
        <div className="mt-4 overflow-hidden">
          <svg
            viewBox={`0 0 ${String(CHART_WIDTH)} ${String(CHART_HEIGHT)}`}
            role="img"
            aria-label={t('mood.graph.chartAria', { days })}
            className="h-44 w-full"
          >
            {[1, 3, 5].map((level) => {
              const y = PAD_TOP + ((5 - level) / 4) * plotHeight;
              const emoji = level === 5 ? '😌' : level === 3 ? '😐' : '😔';
              return (
                <g key={level}>
                  <line
                    x1={PAD_LEFT}
                    y1={y}
                    x2={CHART_WIDTH - PAD_RIGHT}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeDasharray="4 4"
                  />
                  <text x={8} y={y + 4} fontSize="13" fill="var(--text-muted)" aria-hidden="true">
                    {emoji}
                  </text>
                </g>
              );
            })}

            {activeCoords.length >= 2 ? (
              <polyline
                fill="none"
                stroke="var(--primary-strong)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />
            ) : null}

            {activeCoords.map((point) => (
              <circle
                key={point.date}
                cx={point.x}
                cy={point.y}
                r={days === 7 ? 5 : 3.5}
                fill="var(--accent-mint)"
                stroke="var(--primary-strong)"
                strokeWidth="2"
              >
                <title>{`${point.label}: ${t(`mood.levels.${String(Math.round(point.value ?? 3))}`)}`}</title>
              </circle>
            ))}

            {series[0] ? (
              <text x={PAD_LEFT} y={CHART_HEIGHT - 6} fontSize="11" fill="var(--text-muted)">
                {series[0].label}
              </text>
            ) : null}
            {series[series.length - 1] ? (
              <text
                x={CHART_WIDTH - PAD_RIGHT}
                y={CHART_HEIGHT - 6}
                fontSize="11"
                textAnchor="end"
                fill="var(--text-muted)"
              >
                {series[series.length - 1]?.label}
              </text>
            ) : null}
          </svg>
        </div>
      )}
    </GlassCard>
  );
}
