"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

export default function GlitchText({ text, className }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const updateCanvasSize = () => {
      const container = canvas.parentElement
      if (!container) return

      canvas.width = container.clientWidth
      canvas.height = Math.min(container.clientWidth * 0.4, window.innerHeight * 0.5)

      drawGlitchText()
    }

    // Draw the glitched text
    const drawGlitchText = () => {
      if (!ctx || !canvas) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Set text properties
      const fontSize = Math.min(canvas.width * 0.2, 300)
      ctx.font = `bold ${fontSize}px Arial, sans-serif`
      ctx.textBaseline = "middle"

      // Measure text to center it
      const textMetrics = ctx.measureText(text)
      const textWidth = textMetrics.width
      const x = (canvas.width - textWidth) / 2
      const y = canvas.height / 2

      // Draw main text
      ctx.fillStyle = "#000"
      ctx.fillText(text, x, y)

      // Apply glitch effect
      applyGlitchEffect(ctx, x, y, textWidth, fontSize, text)
    }

    const applyGlitchEffect = (ctx, x, y, width, fontSize, text) => {
      // Create glitch slices
      const sliceCount = 10
      const sliceHeight = fontSize / sliceCount

      for (let i = 0; i < sliceCount; i++) {
        if (Math.random() > 0.8) {
          const sliceY = y - fontSize / 2 + i * sliceHeight
          const offsetX = (Math.random() - 0.5) * 20

          // Create clipping region for this slice
          ctx.save()
          ctx.beginPath()
          ctx.rect(x - 10, sliceY, width + 20, sliceHeight)
          ctx.clip()

          // Draw offset text for this slice
          ctx.fillStyle = "#000"
          ctx.fillText(text, x + offsetX, y)

          ctx.restore()
        }
      }

      // Add some RGB shift for certain parts
      if (Math.random() > 0.7) {
        // Red channel shift
        ctx.save()
        ctx.globalCompositeOperation = "lighten"
        ctx.fillStyle = "rgba(255,0,0,0.5)"
        ctx.fillText(text, x + (Math.random() - 0.5) * 10, y)
        ctx.restore()

        // Blue channel shift
        ctx.save()
        ctx.globalCompositeOperation = "lighten"
        ctx.fillStyle = "rgba(0,0,255,0.5)"
        ctx.fillText(text, x - (Math.random() - 0.5) * 10, y)
        ctx.restore()
      }
    }

    // Initial setup
    updateCanvasSize()

    // Handle resize
    window.addEventListener("resize", updateCanvasSize)

    // Create animation loop for subtle continuous glitching
    let animationId

    const animate = () => {
      if (Math.random() > 0.7) {
        drawGlitchText()
      }
      animationId = requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener("resize", updateCanvasSize)
      cancelAnimationFrame(animationId)
    }
  }, [text])

  return (
    <div className={cn("w-full relative", className)}>
      <canvas ref={canvasRef} className="w-full" />
    </div>
  )
}
