// A hanko-style red seal. Default character is 火 ("fire"), a nod to the flame.
export default function Hanko({ char = '火', size = 44, className = '', title }) {
  return (
    <span
      className={`hanko ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.5 }}
      role="img"
      aria-label={title || 'Hibachi Xpress seal'}
    >
      {char}
    </span>
  )
}
