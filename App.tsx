import React, { useState } from 'react';
import { WeatherType } from './types';
import WeatherCard from './components/WeatherCard';
import { Sun, CloudRain, Snowflake, Wind, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<WeatherType>(WeatherType.ALL);

  const weatherData = [
    {
      id: 'sun',
      type: WeatherType.SUN,
      title: 'Sunny',
      description: 'Clear skies and bright sunshine.',
      temperature: '28°C'
    },
    {
      id: 'rain',
      type: WeatherType.RAIN,
      title: 'Rainy',
      description: 'Heavy showers with chance of thunder.',
      temperature: '16°C'
    },
    {
      id: 'snow',
      type: WeatherType.SNOW,
      title: 'Snowy',
      description: 'Light snowfall accumulating.',
      temperature: '-4°C'
    },
    {
      id: 'wind',
      type: WeatherType.WIND,
      title: 'Windy',
      description: 'Strong gusts from the northwest.',
      temperature: '12°C'
    }
  ];

  const filteredWeather = activeFilter === WeatherType.ALL 
    ? weatherData 
    : weatherData.filter(w => w.type === activeFilter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12">
      <header className="max-w-6xl mx-auto mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-4">
          Elemental Weather
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          Interactive animated cards demonstrating various atmospheric conditions.
        </p>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setActiveFilter(WeatherType.ALL)}
            className={`flex items-center px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
              activeFilter === WeatherType.ALL
                ? 'bg-white text-slate-900 shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4 mr-2" />
            All
          </button>
          
          <button
            onClick={() => setActiveFilter(WeatherType.SUN)}
            className={`flex items-center px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
              activeFilter === WeatherType.SUN
                ? 'bg-yellow-400 text-yellow-950 shadow-[0_0_20px_rgba(250,204,21,0.4)]'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Sun className="w-4 h-4 mr-2" />
            Sun
          </button>

          <button
            onClick={() => setActiveFilter(WeatherType.RAIN)}
            className={`flex items-center px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
              activeFilter === WeatherType.RAIN
                ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <CloudRain className="w-4 h-4 mr-2" />
            Rain
          </button>

          <button
            onClick={() => setActiveFilter(WeatherType.SNOW)}
            className={`flex items-center px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
              activeFilter === WeatherType.SNOW
                ? 'bg-sky-200 text-sky-900 shadow-[0_0_20px_rgba(186,230,253,0.4)]'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Snowflake className="w-4 h-4 mr-2" />
            Snow
          </button>

          <button
            onClick={() => setActiveFilter(WeatherType.WIND)}
            className={`flex items-center px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
              activeFilter === WeatherType.WIND
                ? 'bg-stone-400 text-stone-900 shadow-[0_0_20px_rgba(168,162,158,0.4)]'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Wind className="w-4 h-4 mr-2" />
            Wind
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredWeather.map((weather) => (
            <WeatherCard
              key={weather.id}
              type={weather.type}
              title={weather.title}
              description={weather.description}
              temperature={weather.temperature}
            />
          ))}
        </div>
        
        {filteredWeather.length === 0 && (
           <div className="text-center text-slate-500 py-20">
             Select a weather condition to view.
           </div>
        )}
      </main>
    </div>
  );
};

export default App;