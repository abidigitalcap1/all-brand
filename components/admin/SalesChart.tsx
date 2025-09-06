import React, { useState, useMemo, useRef } from 'react';
import type { SalesDataPoint } from '../../types';

interface SalesChartProps {
  data: SalesDataPoint[];
}

const SalesChart: React.FC<SalesChartProps> = ({ data }) => {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: SalesDataPoint } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const padding = { top: 20, right: 20, bottom: 30, left: 50 };
  const width = 600;
  const height = 320;

  const { xScale, yScale, linePath, points } = useMemo(() => {
    const w = width - padding.left - padding.right;
    const h = height - padding.top - padding.bottom;
    
    const maxValue = Math.max(...data.map(d => d.value));
    
    const xScale = (index: number) => padding.left + (index / (data.length - 1)) * w;
    const yScale = (value: number) => padding.top + h - (value / maxValue) * h;

    const linePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.value)}`).join(' ');
    
    const points = data.map((d, i) => ({
      x: xScale(i),
      y: yScale(d.value),
      data: d,
    }));

    return { xScale, yScale, linePath, points };
  }, [data, padding.left, padding.right, padding.top, padding.bottom]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const closestPoint = points.reduce((prev, curr) => 
        Math.abs(curr.x - x) < Math.abs(prev.x - x) ? curr : prev
    );
    setTooltip({ ...closestPoint, x: closestPoint.x, y: closestPoint.y });
  };
  
  const handleMouseLeave = () => {
    setTooltip(null);
  };
  
  const yAxisLabels = useMemo(() => {
     const maxValue = Math.max(...data.map(d => d.value));
     return [0, maxValue/2, maxValue].map(val => ({
         value: val,
         y: yScale(val)
     }));
  }, [data, yScale]);

  return (
    <div className="relative w-full h-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Y-axis grid lines */}
        {yAxisLabels.map(({ y }) => (
            <line key={y} x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#e5e7eb" className="dark:stroke-dark-border" strokeDasharray="2,2"/>
        ))}
        {/* Y-axis labels */}
        {yAxisLabels.map(({ value, y }) => (
             <text key={value} x={padding.left - 10} y={y} dy="0.32em" textAnchor="end" className="text-xs fill-gray-500 dark:fill-dark-text-secondary">
                ${(value/1000).toFixed(1)}k
            </text>
        ))}
        {/* X-axis labels */}
        {data.map((d, i) => (
            <text key={d.label} x={xScale(i)} y={height - padding.bottom + 15} textAnchor="middle" className="text-xs fill-gray-500 dark:fill-dark-text-secondary">
                {d.label}
            </text>
        ))}

        {/* Line path */}
        <path d={linePath} fill="none" stroke="#3b82f6" strokeWidth="2" />
        
        {/* Tooltip elements */}
        {tooltip && (
          <>
            <line x1={tooltip.x} y1={padding.top} x2={tooltip.x} y2={height - padding.bottom} stroke="#9ca3af" className="dark:stroke-gray-500" strokeDasharray="3,3" />
            <circle cx={tooltip.x} cy={tooltip.y} r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />
          </>
        )}
      </svg>
      {/* Tooltip box */}
      {tooltip && (
          <div 
            className="absolute p-2 text-xs bg-gray-800 text-white rounded-md shadow-lg pointer-events-none transition-opacity"
            style={{ left: tooltip.x, top: tooltip.y - 40, transform: `translateX(-50%)` }}
          >
            ${tooltip.data.value.toLocaleString()}
          </div>
      )}
    </div>
  );
};

export default SalesChart;
