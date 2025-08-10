"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Music, VolumeX, Sparkles } from "lucide-react"

export default function CartasBajoEstrellas() {
  const [showLetter, setShowLetter] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null)
  const [typingText, setTypingText] = useState("")
  const [currentParagraph, setCurrentParagraph] = useState(0)

  const letterParagraphs = [
    "Bajo este cielo estrellado, quiero que sepas que cada día a tu lado es como descubrir una nueva constelación. Eres la luz más brillante en mi universo personal.",
    "Cuando te miro, veo todo lo que siempre soñé encontrar: una sonrisa que ilumina mis días más grises, una mirada que me hace sentir en casa, y un corazón tan puro que me inspira a ser mejor persona cada día.",
    "Sabes qué es lo más hermoso de todo esto? Que no solo me enamoré de tu belleza exterior, sino de cada pequeño detalle que te hace única: tu forma de reír cuando algo te divierte, cómo te concentras cuando estudias, y esa manera tan especial que tienes de hacer que todo parezca posible.",
    "Quiero ser tu compañero en cada aventura, tu apoyo en cada desafío, y tu celebración en cada triunfo. Quiero conocer todos tus sueños y ayudarte a alcanzarlos, uno por uno, como si fueran estrellas que podemos tocar juntos.",
    "Esta página web es solo una pequeña muestra de lo que siento por ti. Cada estrella que cae representa un momento especial que hemos vivido, cada corazón que flota es un 'te amo' que quiero decirte, y cada brillo es la felicidad que me das solo con existir.",
    "Mi amor, quiero que sepas que contigo he encontrado mi lugar en el mundo. Eres mi presente más hermoso y mi futuro más esperado. No importa qué tan lejos estén las estrellas, mi amor por ti las alcanza y las supera.",
    "Así como estas estrellas brillan en la oscuridad, tú iluminas cada rincón de mi vida. Te amo más de lo que las palabras pueden expresar, más de lo que el tiempo puede medir, y más de lo que mi corazón puede contener. Eres mi todo, mi siempre, mi para siempre. ✨💕",
  ]

  useEffect(() => {
    const audio = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.wav")
    audio.loop = true
    audio.volume = 0.2
    setAudioElement(audio)

    return () => {
      if (audio) {
        audio.pause()
        audio.src = ""
      }
    }
  }, [])

  useEffect(() => {
    if (showLetter && currentParagraph < letterParagraphs.length) {
      const text = letterParagraphs[currentParagraph]
      let index = 0
      setTypingText("")

      const timer = setInterval(() => {
        if (index < text.length) {
          setTypingText(text.slice(0, index + 1))
          index++
        } else {
          clearInterval(timer)
          setTimeout(() => {
            setCurrentParagraph((prev) => prev + 1)
          }, 1200)
        }
      }, 40)

      return () => clearInterval(timer)
    }
  }, [showLetter, currentParagraph])

  const toggleMusic = () => {
    if (audioElement) {
      if (isPlaying) {
        audioElement.pause()
      } else {
        audioElement.play().catch(() => {})
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleShowLetter = () => {
    setShowLetter(true)
    setCurrentParagraph(0)
    setTypingText("")
    if (audioElement && !isPlaying) {
      audioElement.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0316] via-[#1a0a2a] to-[#300e2e] relative overflow-hidden">
      {/* Lluvia de estrellas */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={`falling-star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-falling-star opacity-80"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Estrellas parpadeantes de fondo */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(180)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              opacity: 0.8,
            }}
          />
        ))}
      </div>

      {/* Corazones flotantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Heart
            key={`heart-${i}`}
            className="absolute text-pink-300 animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 10}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Partículas brillantes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <Sparkles
            key={`sparkle-${i}`}
            className="absolute text-yellow-200 animate-sparkle opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 15 + 8}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Luna con resplandor */}
      <div className="absolute top-10 right-10">
        <div className="w-24 h-24 bg-yellow-100 rounded-full shadow-2xl opacity-90 animate-glow" />
        <div className="absolute inset-0 w-24 h-24 bg-yellow-200 rounded-full blur-xl opacity-30 animate-pulse" />
      </div>

      {/* Control de música */}
      <Button
        onClick={toggleMusic}
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 text-white hover:bg-white/10 z-50 backdrop-blur-sm border border-white/20 rounded-full"
      >
        {isPlaying ? <Music className="h-5 w-5 animate-pulse" /> : <VolumeX className="h-5 w-5" />}
      </Button>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="text-center max-w-4xl mx-auto">
          {!showLetter ? (
            <div className="space-y-8 animate-magical-entrance">
              <div className="space-y-6">
                <div className="relative">
                  <Heart className="w-20 h-20 text-pink-300 mx-auto animate-heartbeat drop-shadow-2xl" />
                  <div className="absolute inset-0 w-20 h-20 mx-auto bg-pink-300 rounded-full blur-xl opacity-30 animate-pulse" />
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-yellow-300 mb-6 font-serif animate-text-shimmer">
                  Cartas bajo las estrellas
                </h1>

                <p className="text-2xl text-pink-200 mb-8 animate-fade-in-up font-light tracking-wide">
                  Un mensaje especial esperándote en el cosmos...
                </p>
              </div>

              <div className="relative z-50">
                <Button
                  onClick={handleShowLetter}
                  className="bg-gradient-to-r from-pink-500 via-purple-500 to-rose-600 hover:from-pink-600 hover:via-purple-600 hover:to-rose-700 text-white px-12 py-6 text-xl rounded-full shadow-2xl transform hover:scale-110 transition-all duration-500 animate-button-glow border-2 border-white/30 cursor-pointer relative z-50"
                  style={{ pointerEvents: "auto" }}
                >
                  <Sparkles className="mr-3 h-6 w-6 animate-spin" />
                  Lee lo que siento por ti princesa
                  <Heart className="ml-3 h-6 w-6 animate-bounce" />
                </Button>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-rose-600 rounded-full blur-xl opacity-30 animate-pulse pointer-events-none" />
              </div>
            </div>
          ) : (
            <Card className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl animate-card-entrance">
              {/* Superficie oscura para alto contraste */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-xl" />
              {/* Brillos suaves de color, muy sutiles */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 via-fuchsia-500/10 to-violet-500/10" />
              {/* Textura radial muy tenue para profundidad */}
              <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(255,255,255,0.08),transparent)]" />
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 opacity-70" />

              <div className="relative z-10 p-8 md:p-12 text-left">
                <div className="text-center mb-8 md:mb-10">
                  <div className="relative inline-block">
                    <Heart className="w-14 h-14 md:w-16 md:h-16 text-pink-300 mx-auto mb-4 md:mb-6 animate-heartbeat drop-shadow-lg" />
                    <div className="absolute inset-0 w-16 h-16 mx-auto bg-pink-300 rounded-full blur-lg opacity-30 animate-pulse" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-purple-200 animate-text-glow">
                    Para mi niña hermosa
                  </h2>
                </div>

                {/* Contenido con alto contraste y legibilidad */}
                <div className="space-y-7 md:space-y-8 text-[17px] md:text-lg leading-relaxed font-light selection:bg-pink-500/30 selection:text-white text-[#F8F7FB] text-shadow-soft">
                  {letterParagraphs.slice(0, currentParagraph).map((paragraph, index) => (
                    <p
                      key={index}
                      className={`animate-paragraph-appear ${
                        index === 1 || index === 3 || index === 5
                          ? "text-pink-100"
                          : index === 6
                            ? "text-center text-xl md:text-2xl font-medium text-yellow-100 border-t border-white/10 pt-6"
                            : ""
                      }`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {currentParagraph < letterParagraphs.length && (
                    <p
                      className={`text-pink-50 ${
                        currentParagraph === 6
                          ? "text-center text-xl md:text-2xl font-medium text-yellow-100 border-t border-white/10 pt-6"
                          : ""
                      }`}
                    >
                      {typingText}
                      <span className="animate-blink text-yellow-200 ml-1">|</span>
                    </p>
                  )}
                </div>

                {currentParagraph >= letterParagraphs.length && (
                  <div className="text-center mt-10 md:mt-12 pt-6 md:pt-8 border-t border-white/15 animate-signature-appear">
                    <p className="text-pink-100 font-serif italic text-lg md:text-xl mb-2">
                      Con todo mi amor infinito,
                    </p>
                    <p className="font-bold text-2xl md:text-3xl bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
                      Jhoan ❤️
                    </p>
                    <div className="flex justify-center mt-4 space-x-2">
                      {[...Array(5)].map((_, i) => (
                        <Heart
                          key={i}
                          className="w-4 h-4 text-pink-300 animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>

      <style jsx>{`
        /* Mejoras de legibilidad */
        .text-shadow-soft {
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);
        }

        @keyframes falling-star {
          0% { transform: translateY(-100vh) translateX(0) rotate(45deg); opacity: 1; }
          100% { transform: translateY(100vh) translateX(-100px) rotate(45deg); opacity: 0; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(8deg); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1) rotate(180deg); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 255, 255, 0.25); }
          50% { box-shadow: 0 0 40px rgba(255, 255, 255, 0.5), 0 0 60px rgba(255, 255, 255, 0.25); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes magical-entrance {
          0% { opacity: 0; transform: translateY(50px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes card-entrance {
          0% { opacity: 0; transform: translateY(100px) scale(0.95) rotateX(8deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotateX(0deg); }
        }
        @keyframes text-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes button-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.45); }
          50% { box-shadow: 0 0 40px rgba(236, 72, 153, 0.8), 0 0 60px rgba(147, 51, 234, 0.5); }
        }
        @keyframes paragraph-appear {
          0% { opacity: 0; transform: translateX(-18px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes signature-appear {
          0% { opacity: 0; transform: translateY(24px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-falling-star { animation: falling-star linear infinite; }
        .animate-twinkle { animation: twinkle ease-in-out infinite; }
        .animate-float { animation: float ease-in-out infinite; }
        .animate-sparkle { animation: sparkle ease-in-out infinite; }
        .animate-glow { animation: glow ease-in-out 3s infinite; }
        .animate-heartbeat { animation: heartbeat ease-in-out 2s infinite; }
        .animate-magical-entrance { animation: magical-entrance 1.2s ease-out; }
        .animate-card-entrance { animation: card-entrance 0.9s ease-out; }
        .animate-text-shimmer { background-size: 200% auto; animation: text-shimmer 3s linear infinite; }
        .animate-button-glow { animation: button-glow 2s ease-in-out infinite; }
        .animate-paragraph-appear { animation: paragraph-appear 0.6s ease-out both; }
        .animate-signature-appear { animation: signature-appear 0.8s ease-out 0.4s both; }
        .animate-blink { animation: blink 1s infinite; }
      `}</style>
    </div>
  )
}
