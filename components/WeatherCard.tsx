interface WeatherCardProps {
  city: string
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  icon: string
}

export default function WeatherCard({
  city,
  temperature,
  description,
  humidity,
  windSpeed,
  icon
}: WeatherCardProps) {
  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">{city}</h1>
        <div className="text-6xl mb-4">{icon}</div>
        <div className="text-5xl font-light text-white mb-2">{temperature}°C</div>
        <p className="text-white/80 text-lg capitalize">{description}</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <div className="text-white/80 text-sm uppercase tracking-wide mb-1">Humidity</div>
          <div className="text-white text-2xl font-semibold">{humidity}%</div>
        </div>
        <div className="bg-white/10 rounded-2xl p-4 text-center">
          <div className="text-white/80 text-sm uppercase tracking-wide mb-1">Wind Speed</div>
          <div className="text-white text-2xl font-semibold">{windSpeed} km/h</div>
        </div>
      </div>
    </div>
  )
}