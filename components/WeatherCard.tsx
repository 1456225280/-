import React from 'react';
import { WeatherType } from '../types';
import { SunAnimation } from './animations/SunAnimation';
import { RainAnimation } from './animations/RainAnimation';
import { SnowAnimation } from './animations/SnowAnimation';
import { WindAnimation } from './animations/WindAnimation';

interface Props {
  type: WeatherType;
  title: string;
  description: string;
  temperature: string;
}

const WeatherCard: React.FC<Props> = ({ type, title, description, temperature }) => {
  const renderAnimation = () => {
    switch (type) {
      case WeatherType.SUN:
        return <SunAnimation />;
      case WeatherType.RAIN:
        return <RainAnimation />;
      case WeatherType.SNOW:
        return <SnowAnimation />;
      case WeatherType.WIND:
        return <WindAnimation />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-4 shadow-2xl border border-slate-800 hover:border-slate-600 transition-all duration-300 transform hover:-translate-y-1">
      <div className="mb-4">
        {renderAnimation()}
      </div>
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
        <div className="text-2xl font-light text-white">
          {temperature}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;