"use client"

import { useState } from "react"
import { Moon, Sun, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DorstlikFood() {
  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const foodItems = {
    lavash: [
      { id: 1, name: "Klassik Lavash", price: 28000 },
      { id: 2, name: "Mini Lavash", price: 25000 },
      { id: 3, name: "Sizga Mos Lavash", price: 35000 },
    ],
    hotdog: [
      { id: 4, name: "Klassik Hot Dog", price: 15000 },
      { id: 5, name: "Cheese Hot Dog", price: 20000 },
      { id: 6, name: "Jumbo Hot Dog", price: 22000 },
    ],
    doner: [
      { id: 7, name: "Klassik Doner", price: 28000 },
      { id: 8, name: "Mini Doner", price: 25000 },
      { id: 9, name: "Sizga Mos Doner", price: 32000 },
    ],
    hamburger: [
      { id: 10, name: "Klassik Burger", price: 25000 },
      { id: 11, name: "Cheeseburger", price: 28000 },
      { id: 12, name: "Double Burger", price: 35000 },
    ],
    drinks: [
      { id: 13, name: "Coca Cola 0.5L", price: 8000 },
      { id: 14, name: "Coca Cola 1L", price: 12000 },
      { id: 15, name: "Coca Cola 1.5L", price: 16000 },
      { id: 16, name: "Fanta 0.5L", price: 8000 },
      { id: 17, name: "Fanta 1L", price: 12000 },
      { id: 18, name: "Fanta 1.5L", price: 18000 },
      { id: 19, name: "Choy", price: 5000 },
      { id: 20, name: "Kofe", price: 6000 },
    ],
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-lg transition-all duration-300 ${
          darkMode ? "bg-black/80 border-blue-900/50" : "bg-white/80 border-gray-200/50"
        } border-b shadow-2xl`}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">DF</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                Do'stlik Food
              </h1>
            </div>

            {/* Navigation - Hidden on mobile */}
            <nav className="hidden lg:flex space-x-8">
              {["lavash", "hotdog", "doner", "hamburger", "drinks"].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    darkMode ? "hover:bg-blue-900/30 hover:text-blue-300" : "hover:bg-blue-50 hover:text-blue-900"
                  }`}
                >
                  {item === "drinks"
                    ? "Ichimliklar"
                    : item === "lavash"
                      ? "Lavashlar"
                      : item === "hotdog"
                        ? "Hot Doglar"
                        : item === "doner"
                          ? "Donerlar"
                          : "Gamburgerlar"}
                </a>
              ))}
            </nav>

            {/* Dark Mode Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className={`border-2 transition-all duration-300 ${
                darkMode
                  ? "border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black"
                  : "border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
              } bg-transparent rounded-xl`}
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          <nav className="lg:hidden mt-6 flex flex-wrap gap-3 justify-center">
            {["lavash", "hotdog", "doner", "hamburger", "drinks"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  darkMode
                    ? "bg-gray-800/50 hover:bg-blue-900/30 hover:text-blue-300"
                    : "bg-gray-100 hover:bg-blue-50 hover:text-blue-900"
                }`}
              >
                {item === "drinks"
                  ? "Ichimliklar"
                  : item === "lavash"
                    ? "Lavashlar"
                    : item === "hotdog"
                      ? "Hot Doglar"
                      : item === "doner"
                        ? "Donerlar"
                        : "Gamburgerlar"}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-blue-900 via-black to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Do'stlik Food
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">Eng mazali va sifatli fast food menyusi</p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-white mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Food Sections */}
      <main className="container mx-auto px-4 py-16">
        {/* Lavashlar */}
        <section id="lavash" className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-black bg-clip-text text-transparent">
            Lavashlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodItems.lavash.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                  darkMode
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                    : "bg-white border border-gray-100"
                }`}
              >
                {/* Bu yerga o'zingizning lavash rasmingizni qo'ying */}
                <img src="/placeholder.svg?height=250&width=400" alt={item.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3">{item.name}</h4>
                  <div className="flex justify-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hot Doglar */}
        <section id="hotdog" className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-black bg-clip-text text-transparent">
            Hot Doglar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodItems.hotdog.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                  darkMode
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                    : "bg-white border border-gray-100"
                }`}
              >
                {/* Bu yerga o'zingizning hot dog rasmingizni qo'ying */}
                <img src="/placeholder.svg?height=250&width=400" alt={item.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3">{item.name}</h4>
                  <div className="flex justify-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Donerlar */}
        <section id="doner" className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-black bg-clip-text text-transparent">
            Donerlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodItems.doner.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                  darkMode
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                    : "bg-white border border-gray-100"
                }`}
              >
                {/* Bu yerga o'zingizning doner rasmingizni qo'ying */}
                <img src="/placeholder.svg?height=250&width=400" alt={item.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3">{item.name}</h4>
                  <div className="flex justify-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gamburgerlar */}
        <section id="hamburger" className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-black bg-clip-text text-transparent">
            Gamburgerlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodItems.hamburger.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                  darkMode
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                    : "bg-white border border-gray-100"
                }`}
              >
                {/* Bu yerga o'zingizning gamburger rasmingizni qo'ying */}
                <img src="/placeholder.svg?height=250&width=400" alt={item.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3">{item.name}</h4>
                  <div className="flex justify-center">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ichimliklar */}
        <section id="drinks" className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-900 to-black bg-clip-text text-transparent">
            Ichimliklar
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {foodItems.drinks.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-3xl ${
                  darkMode
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
                    : "bg-white border border-gray-100"
                }`}
              >
                {/* Ichimlik rasmlari */}
                <img
                  src={
                    item.name.includes("Coca Cola")
                      ? "/placeholder.svg?height=200&width=200&query=coca cola bottle"
                      : item.name.includes("Fanta")
                        ? "/placeholder.svg?height=200&width=200&query=fanta orange soda bottle"
                        : item.name.includes("Choy")
                          ? "/placeholder.svg?height=200&width=200&query=hot tea cup"
                          : "/placeholder.svg?height=200&width=200&query=coffee cup"
                  }
                  alt={item.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-bold mb-2 text-center">{item.name}</h4>
                  <div className="flex justify-center">
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`py-12 mt-20 ${
          darkMode
            ? "bg-gradient-to-r from-black via-gray-900 to-black border-gray-800"
            : "bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white border-gray-700"
        } border-t-2`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <h4 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent mb-2">
                Do'stlik Food
              </h4>
              <p className="text-gray-300">Eng mazali fast food menyusi</p>
            </div>

            <div className="flex space-x-6">
              {/* Bu yerga o'zingizning Instagram linkingizni qo'ying */}
              <a
                href="https://instagram.com/dostlik.food"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white hover:from-blue-700 hover:to-blue-900 transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <Instagram className="h-6 w-6" />
              </a>

              {/* Bu yerga o'zingizning Telegram linkingizni qo'ying */}
              <a
                href="https://t.me/karimv_u"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white hover:from-blue-700 hover:to-blue-900 transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16l-1.61 7.548c-.121.546-.44.68-.89.424l-2.46-1.812-1.187 1.142c-.131.131-.242.242-.497.242l.177-2.51 4.589-4.149c.199-.177-.043-.275-.309-.098l-5.674 3.57-2.444-.763c-.531-.166-.542-.531.111-.785l9.544-3.68c.442-.166.83.099.69.785z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700 text-center">
            <p className="text-gray-400">&copy; 2024 Do'stlik Food. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
