import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes.jsx'
// Latin subsets only — the site is English, so we skip the hundreds of CJK
// subset @font-face rules. The hanko's 火 falls back to the system CJK font.
import '@fontsource/dela-gothic-one/latin-400.css'
import '@fontsource/zen-kaku-gothic-new/latin-400.css'
import '@fontsource/zen-kaku-gothic-new/latin-500.css'
import '@fontsource/zen-kaku-gothic-new/latin-700.css'
import '@fontsource/zen-kaku-gothic-new/latin-900.css'
import './styles/global.css'

export const createRoot = ViteReactSSG({ routes })
