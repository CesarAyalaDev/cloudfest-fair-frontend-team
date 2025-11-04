/**
 * CVSSHeatmap Component
 *
 * Displays CVSS scores as a treemap visualization
 */

import React from 'react';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { Vulnerability } from '../types/vulnerability';
import { getCvssColor } from '../utils/scoreCalculation';

interface CVSSHeatmapProps {
  /** Array of vulnerabilities */
  vulnerabilities: Vulnerability[];
}

/**
 * CVSSHeatmap displays plugins colored by CVSS score
 */
export function CVSSHeatmap({ vulnerabilities }: CVSSHeatmapProps) {
  // Transform vulnerability data for treemap
  // Group by plugin and use highest CVSS score
  const pluginMap = new Map<string, { cvss: number; count: number }>();

  vulnerabilities.forEach(vuln => {
    const existing = pluginMap.get(vuln.plugin);
    if (!existing || vuln.cvss > existing.cvss) {
      pluginMap.set(vuln.plugin, {
        cvss: existing ? Math.max(existing.cvss, vuln.cvss) : vuln.cvss,
        count: existing ? existing.count + 1 : 1
      });
    }
  });

  const treemapData = Array.from(pluginMap.entries()).map(([plugin, data]) => ({
    name: plugin,
    size: data.count * 100, // Size based on vulnerability count
    cvss: data.cvss,
    fill: getCvssColor(data.cvss),
    count: data.count
  }));

  const CustomizedContent = (props: any) => {
    const { x, y, width, height, name, cvss } = props;

    // Only show label if there's enough space and data is valid
    const showLabel = width > 60 && height > 40 && cvss !== undefined;

    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          style={{
            fill: props.fill,
            stroke: 'var(--border-color)',
            strokeWidth: 2
          }}
        />
        {showLabel && (
          <>
            <text
              x={x + width / 2}
              y={y + height / 2 - 10}
              textAnchor="middle"
              fill="#fff"
              fontSize={12}
              fontWeight="bold"
            >
              {name}
            </text>
            <text
              x={x + width / 2}
              y={y + height / 2 + 10}
              textAnchor="middle"
              fill="#fff"
              fontSize={14}
              fontWeight="bold"
            >
              {cvss?.toFixed(1)}
            </text>
          </>
        )}
      </g>
    );
  };

  return (
    <div className="cvss-heatmap">
      <div className="cvss-heatmap__header">
        <h3>CVSS Score Heatmap</h3>
        <div className="cvss-heatmap__legend">
          <span className="cvss-heatmap__legend-item">
            <span className="cvss-heatmap__legend-color" style={{ backgroundColor: '#22c55e' }}></span>
            Low CVSS
          </span>
          <span className="cvss-heatmap__legend-item">
            <span className="cvss-heatmap__legend-color" style={{ backgroundColor: '#ef4444' }}></span>
            High CVSS
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <Treemap
          data={treemapData}
          dataKey="size"
          aspectRatio={4 / 3}
          stroke="var(--border-color)"
          content={<CustomizedContent />}
        >
          <Tooltip
            formatter={(value: number, name: string, props: any) => [
              `CVSS: ${props.payload?.cvss?.toFixed(1) || 'N/A'}, Count: ${props.payload?.count || 0}`,
              props.payload?.name || 'Unknown'
            ]}
            contentStyle={{
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px'
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}
