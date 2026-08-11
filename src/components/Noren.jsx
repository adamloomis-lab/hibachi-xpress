import Hanko from './Hanko.jsx'

// A noren (shop-curtain) style divider: a hanging fabric band split into panels,
// with the hanko seal centered. Purely decorative.
export default function Noren({ dark = false }) {
  return (
    <div className={`noren ${dark ? 'noren-dark' : ''}`} aria-hidden="true">
      <div className="noren-band">
        <span className="noren-panel" />
        <span className="noren-panel" />
        <span className="noren-seal"><Hanko size={52} /></span>
        <span className="noren-panel" />
        <span className="noren-panel" />
      </div>
    </div>
  )
}
