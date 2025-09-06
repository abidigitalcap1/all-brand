import React, { useMemo } from 'react';

declare global {
    interface Window {
        feather: any;
    }
}

interface FeatherIconProps {
  name: string;
  className?: string;
}

const FeatherIcon: React.FC<FeatherIconProps> = ({ name, className = "w-5 h-5" }) => {
  const svgHtml = useMemo(() => {
    if (typeof window !== 'undefined' && window.feather && window.feather.icons[name]) {
      const svg = window.feather.icons[name].toSvg({ class: className });
      return { __html: svg };
    }
    // Return an empty placeholder if feather is not available or icon doesn't exist
    return { __html: `<i class="${className}"></i>` };
  }, [name, className]);

  // Using a span wrapper is a common practice for dangerouslySetInnerHTML to avoid extra divs
  return <span dangerouslySetInnerHTML={svgHtml} />;
};

export default FeatherIcon;
