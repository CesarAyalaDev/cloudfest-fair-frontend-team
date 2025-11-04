/**
 * Admin JavaScript for FAIR Security Dashboard
 *
 * @package FairSecurityDashboard
 */

(function ($) {
    'use strict';

    /**
     * Initialize dashboard functionality
     */
    const FairSecurityDashboard = {
        /**
         * Initialize
         */
        init: function () {
            this.bindEvents();
            this.loadDashboardData();
        },

        /**
         * Bind event handlers
         */
        bindEvents: function () {
            $('#scan-repositories').on('click', this.scanRepositories.bind(this));
            $('#check-vulnerabilities').on('click', this.checkVulnerabilities.bind(this));
            $('#refresh-data').on('click', this.refreshData.bind(this));
            $('#apply-filters').on('click', this.applyFilters.bind(this));
        },

        /**
         * Load dashboard statistics
         */
        loadDashboardData: function () {
            // This will be implemented with actual AJAX calls in the next step
            console.log('Loading dashboard data...');

            // Placeholder data for now
            this.updateStats({
                totalPackages: 0,
                vulnerablePackages: 0,
                criticalIssues: 0,
                lastScan: 'Never'
            });
        },

        /**
         * Update dashboard statistics
         */
        updateStats: function (data) {
            $('#total-packages').text(data.totalPackages);
            $('#vulnerable-packages').text(data.vulnerablePackages);
            $('#critical-issues').text(data.criticalIssues);
            $('#last-scan').text(data.lastScan);
        },

        /**
         * Scan FAIR repositories
         */
        scanRepositories: function (e) {
            e.preventDefault();
            const $button = $(e.target);

            console.log('Scanning FAIR repositories...');

            // Show loading state
            $button.prop('disabled', true).text('Scanning...');

            // This will be implemented with actual AJAX calls in the next step
            setTimeout(() => {
                $button.prop('disabled', false).text('Scan FAIR Repositories');
                this.showNotice('Scan completed successfully!', 'success');
            }, 2000);
        },

        /**
         * Check for vulnerabilities
         */
        checkVulnerabilities: function (e) {
            e.preventDefault();
            const $button = $(e.target);

            console.log('Checking for vulnerabilities...');

            // Show loading state
            $button.prop('disabled', true).text('Checking...');

            // This will be implemented with actual AJAX calls in the next step
            setTimeout(() => {
                $button.prop('disabled', false).text('Check for Vulnerabilities');
                this.showNotice('Vulnerability check completed!', 'success');
            }, 2000);
        },

        /**
         * Refresh dashboard data
         */
        refreshData: function (e) {
            e.preventDefault();
            const $button = $(e.target);

            console.log('Refreshing data...');

            // Show loading state
            $button.prop('disabled', true).text('Refreshing...');

            // Reload data
            setTimeout(() => {
                this.loadDashboardData();
                $button.prop('disabled', false).text('Refresh Data');
                this.showNotice('Data refreshed!', 'success');
            }, 1000);
        },

        /**
         * Apply vulnerability filters
         */
        applyFilters: function (e) {
            e.preventDefault();

            const severity = $('#severity-filter').val();
            const status = $('#status-filter').val();

            console.log('Applying filters:', { severity, status });

            // This will be implemented with actual filtering logic in the next step
            this.showNotice('Filters applied!', 'info');
        },

        /**
         * Show admin notice
         */
        showNotice: function (message, type) {
            type = type || 'info';

            const $notice = $('<div class="notice notice-' + type + ' is-dismissible"><p>' + message + '</p></div>');

            $('.wrap h1').after($notice);

            // Auto-dismiss after 5 seconds
            setTimeout(() => {
                $notice.fadeOut(function () {
                    $(this).remove();
                });
            }, 5000);
        },

        /**
         * Make AJAX request
         */
        ajaxRequest: function (action, data, successCallback, errorCallback) {
            $.ajax({
                url: fairSecurityDashboard.ajaxUrl,
                type: 'POST',
                data: {
                    action: action,
                    nonce: fairSecurityDashboard.nonce,
                    ...data
                },
                success: function (response) {
                    if (response.success) {
                        if (successCallback) {
                            successCallback(response.data);
                        }
                    } else {
                        console.error('AJAX error:', response.data);
                        if (errorCallback) {
                            errorCallback(response.data);
                        }
                    }
                },
                error: function (xhr, status, error) {
                    console.error('AJAX request failed:', error);
                    if (errorCallback) {
                        errorCallback(error);
                    }
                }
            });
        }
    };

    /**
     * Initialize on document ready
     */
    $(document).ready(function () {
        FairSecurityDashboard.init();
    });

})(jQuery);
