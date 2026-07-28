import { Section, Cell } from '@telegram-apps/telegram-ui';
import type { FC, ReactNode } from 'react';
import './StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string | number;
  unit?: string;
  description?: ReactNode;
}

export const StatsCard: FC<StatsCardProps> = ({
  title,
  value,
  unit,
  description,
}) => {
  return (
    <Section>
      <Cell subtitle={description as string}>
        <div className="StatsCard">
          <span className="StatsCard__title">{title}</span>
          <span className="StatsCard__value">
            {value}
            {unit && <span className="StatsCard__unit">{unit}</span>}
          </span>
        </div>
      </Cell>
    </Section>
  );
}
