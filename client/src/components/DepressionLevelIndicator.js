import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const DepressionLevelIndicator = ({ level, score }) => {
  const getLevelConfig = (level) => {
    const configs = {
      none: {
        color: 'text-green-600 dark:text-green-400',
        bgColor: 'bg-green-100 dark:bg-green-900/20',
        borderColor: 'border-green-200 dark:border-green-800',
        icon: <TrendingDown className="h-4 w-4" />,
        text: 'No Depression',
        description: 'You appear to be in good mental health'
      },
      mild: {
        color: 'text-yellow-600 dark:text-yellow-400',
        bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
        borderColor: 'border-yellow-200 dark:border-yellow-800',
        icon: <Minus className="h-4 w-4" />,
        text: 'Mild Depression',
        description: 'Some signs of mild depression detected'
      },
      moderate: {
        color: 'text-orange-600 dark:text-orange-400',
        bgColor: 'bg-orange-100 dark:bg-orange-900/20',
        borderColor: 'border-orange-200 dark:border-orange-800',
        icon: <TrendingUp className="h-4 w-4" />,
        text: 'Moderate Depression',
        description: 'Significant signs of depression detected'
      },
      severe: {
        color: 'text-red-600 dark:text-red-400',
        bgColor: 'bg-red-100 dark:bg-red-900/20',
        borderColor: 'border-red-200 dark:border-red-800',
        icon: <TrendingUp className="h-4 w-4" />,
        text: 'Severe Depression',
        description: 'Severe depression symptoms detected'
      }
    };
    
    return configs[level] || configs.mild;
  };

  const config = getLevelConfig(level);

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      <div className={config.color}>
        {config.icon}
      </div>
      
      <div className="text-sm">
        <div className={`font-medium ${config.color}`}>
          {config.text}
        </div>
        
        {score && (
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Score: {score}/100
          </div>
        )}
      </div>
    </div>
  );
};

export default DepressionLevelIndicator;
