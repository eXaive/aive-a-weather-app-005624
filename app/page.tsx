'use client'

import { useState } from 'react'
import WeatherCard from '../components/WeatherCard'
import SearchBar from '../components/SearchBar'

interface WeatherData {
  city: string
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  icon: string
}

const weatherIcons: { [key: string]: string } = {
  'clear sky': '☀️',
  'few clouds': '🌤️',
  'scattered clouds': '⛅',
  'broken clouds': '☁️',
  'shower rain': '🌦️',
  'rain': '🌧️',
  'thunderstorm': '⛈️',
  'snow': '❄️',
  'mist': '🌫️',
  'default': '🌤️'
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async (city: string) => {
    setLoading(true)
    setError('')
    
    try {
      // Using a mock API response for demonstration
      // In a real app, you would use: const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock weather data based on city name
      const mockData: WeatherData = {
        city: city,
        temperature: Math.floor(Math.random() * 30) + 5, // 5-35°C
        description: Object.keys(weatherIcons)[Math.floor(Math.random() * Object.keys(weatherIcons).length - 1)],
        humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
        windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
        icon: ''
      }
      
      mockData.icon = weatherIcons[mockData.description] || weatherIcons.default
      
      setWeather(mockData)
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Weather App</h1>
          <p className="text-white/80">Get current weather for any city</p>
        </div>
        
        <SearchBar onSearch={fetchWeather} loading={loading} />
        
        {error && (
          <div className="bg-red-500/20 backdrop-blur-lg border border-red-500/30 rounded-2xl p-4 text-center">
            <p className="text-red-100">{error}</p>
          </div>
        )}
        
        {weather && !loading && (
          <WeatherCard
            city={weather.city}
            temperature={weather.temperature}
            description={weather.description}
            humidity={weather.humidity}
            windSpeed={weather.windSpeed}
            icon={weather.icon}
          />
        )}
        
        {!weather && !loading && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20">
            <div className="text-6xl mb-4">🌍</div>
            <p className="text-white/80">Search for a city to see its weather</p>
          </div>
        )}
      </div>
    </main>
  )
}