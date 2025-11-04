/**
 * RemediationGuidance Component
 *
 * Displays remediation guidance cards grouped by severity
 */

import React, { useState } from 'react';
import { RemediationCard } from '../types/vulnerability';
import { getSeverityColor } from '../utils/scoreCalculation';

interface RemediationGuidanceProps {
  /** Array of remediation cards */
  remediationCards: RemediationCard[];
}

/**
 * RemediationGuidance displays actionable remediation steps
 */
export function RemediationGuidance({ remediationCards }: RemediationGuidanceProps) {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const toggleCard = (id: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  return (
    <div className="remediation-guidance">
      <div className="remediation-guidance__header">
        <h3>Remediation Guidance</h3>
      </div>

      <div className="remediation-guidance__grid">
        {remediationCards.map((card) => (
          <div
            key={card.id}
            className="remediation-card"
            style={{ borderLeftColor: getSeverityColor(card.severity) }}
          >
            <div className="remediation-card__header">
              <span
                className={`remediation-card__severity remediation-card__severity--${card.severity.toLowerCase()}`}
                style={{ backgroundColor: getSeverityColor(card.severity) }}
              >
                {card.severity}
              </span>
              <h4 className="remediation-card__title">{card.title}</h4>
            </div>

            <div className="remediation-card__content">
              <div className="remediation-card__item">
                <strong>Affected Versions:</strong>
                <span>{card.affectedVersions}</span>
              </div>

              <div className="remediation-card__item">
                <strong>Recommendation:</strong>
                <p>{card.recommendation}</p>
              </div>

              <button
                className="remediation-card__toggle"
                onClick={() => toggleCard(card.id)}
              >
                {expandedCards.has(card.id) ? 'Hide' : 'View'} patch details
              </button>

              {expandedCards.has(card.id) && (
                <div className="remediation-card__details">
                  <strong>Patch Details:</strong>
                  <p>{card.patchDetails}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
