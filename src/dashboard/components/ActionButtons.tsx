/**
 * ActionButtons Component
 *
 * Displays action buttons for plugin management
 */

import React from 'react';

/**
 * ActionButtons displays primary actions for vulnerability management
 */
export function ActionButtons() {
  const handleUpdatePlugins = () => {
    console.log('Update plugins action triggered');
    // Future: Trigger plugin update scan
  };

  const handleDeactivate = () => {
    const confirmed = window.confirm(
      'Are you sure you want to deactivate vulnerable plugins? This action may affect site functionality.'
    );

    if (confirmed) {
      console.log('Deactivate vulnerable plugins action triggered');
      // Future: Trigger plugin deactivation
    }
  };

  return (
    <div className="action-buttons">
      <button
        className="action-buttons__button action-buttons__button--update"
        onClick={handleUpdatePlugins}
      >
        UPDATE PLUGINS
      </button>
      <button
        className="action-buttons__button action-buttons__button--deactivate"
        onClick={handleDeactivate}
      >
        DEACTIVATE
      </button>
    </div>
  );
}
