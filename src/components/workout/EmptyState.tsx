import { Button, Section } from '@telegram-apps/telegram-ui';
import type { FC, ReactNode } from 'react';
import './EmptyState.css';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <Section className="EmptyState">
      {icon && <div className="EmptyState__icon">{icon}</div>}
      <h3 className="EmptyState__title">{title}</h3>
      {description && (
        <p className="EmptyState__description">{description}</p>
      )}
      {action && (
        <Button size="l" mode="filled" onClick={action.onClick} className="EmptyState__action">
          {action.label}
        </Button>
      )}
    </Section>
  );
}
