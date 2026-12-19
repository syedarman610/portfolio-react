import { useEffect, useRef } from 'react'

export function Reveal({ as: Tag = 'div', className = '', style, children, delay, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const mergedStyle = delay ? { ...style, '--d': `${delay}s` } : style

  return (
    <Tag ref={ref} className={`rv ${className}`.trim()} style={mergedStyle} {...props}>
      {children}
    </Tag>
  )
}
