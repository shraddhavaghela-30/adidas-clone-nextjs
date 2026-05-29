import { useState, useRef, useCallback } from "react"
import Image from "next/image"

export default function ParallaxImage({
    src, alt = '', scale = 1.75, intensity = 80, ...props
}) {
    const containerRef = useRef(null)
    const [transform, setTransform] = useState({x: 0, y: 0, zoomed: false})

    const handleMouseMove = useCallback((e) => {
        const rect = containerRef.current.getBoundingClientRect()
        
        const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
        const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)

        setTransform({
            x: -relX * intensity,
            y: -relY * intensity,
            zoomed: true
        })
    }, [intensity])

    const handleMouseLeave = useCallback(() => {
        setTransform({x: 0, y: 0, zoomed: false})
    }, [])
    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="overflow-hidden relative w-full h-full"
        >
            <div 
                className="w-full h-full"
                style={{
                    transform: `scale(${transform.zoomed ? scale : 1}) translate(${transform.x}px, ${transform.y}px)`,
                    transition: transform.zoomed ? "transform 0.3s ease-out" : "transform 0.3s ease"
                }}
            >
                <Image
                    src={src}
                    alt={alt}
                    {...props}
                />
            </div>
        </div>
    )
}