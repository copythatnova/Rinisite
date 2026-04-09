"use client"

import { useEffect, useRef } from "react"

interface Bubble {
  id: number
  x: number
  y: number
  size: number
  speed: number
  wobble: number
  wobbleSpeed: number
  opacity: number
}

export function BubbleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bubblesRef = useRef<Bubble[]>([])
  const animationRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Track mouse for interactive effect
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener("mousemove", handleMouseMove)

    // Create initial bubbles
    const createBubble = (): Bubble => ({
      id: Math.random(),
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      size: Math.random() * 30 + 10,
      speed: Math.random() * 1.5 + 0.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
      opacity: Math.random() * 0.4 + 0.2,
    })

    // Initialize bubbles
    for (let i = 0; i < 25; i++) {
      const bubble = createBubble()
      bubble.y = Math.random() * canvas.height
      bubblesRef.current.push(bubble)
    }

    const drawBubble = (bubble: Bubble) => {
      if (!ctx) return

      const gradient = ctx.createRadialGradient(
        bubble.x - bubble.size * 0.3,
        bubble.y - bubble.size * 0.3,
        0,
        bubble.x,
        bubble.y,
        bubble.size
      )
      gradient.addColorStop(0, `rgba(255, 255, 255, ${bubble.opacity * 0.9})`)
      gradient.addColorStop(0.4, `rgba(232, 128, 185, ${bubble.opacity * 0.3})`)
      gradient.addColorStop(0.8, `rgba(107, 208, 198, ${bubble.opacity * 0.2})`)
      gradient.addColorStop(1, `rgba(107, 208, 198, 0)`)

      ctx.beginPath()
      ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      // Highlight shine
      ctx.beginPath()
      ctx.arc(
        bubble.x - bubble.size * 0.3,
        bubble.y - bubble.size * 0.3,
        bubble.size * 0.15,
        0,
        Math.PI * 2
      )
      ctx.fillStyle = `rgba(255, 255, 255, ${bubble.opacity * 0.8})`
      ctx.fill()
    }

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      bubblesRef.current = bubblesRef.current.map((bubble) => {
        bubble.wobble += bubble.wobbleSpeed
        bubble.y -= bubble.speed
        bubble.x += Math.sin(bubble.wobble) * 0.5

        // Mouse interaction - bubbles move away from cursor
        const dx = bubble.x - mouseRef.current.x
        const dy = bubble.y - mouseRef.current.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < 100) {
          bubble.x += (dx / distance) * 2
          bubble.y += (dy / distance) * 2
        }

        // Reset bubble when it goes off screen
        if (bubble.y < -bubble.size * 2) {
          return createBubble()
        }

        return bubble
      })

      bubblesRef.current.forEach(drawBubble)
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Spawn new bubbles periodically
    const spawnInterval = setInterval(() => {
      if (bubblesRef.current.length < 35) {
        bubblesRef.current.push(createBubble())
      }
    }, 2000)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      clearInterval(spawnInterval)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}
