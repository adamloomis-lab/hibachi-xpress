import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes.jsx'
import '@fontsource/dela-gothic-one/400.css'
import '@fontsource/zen-kaku-gothic-new/400.css'
import '@fontsource/zen-kaku-gothic-new/500.css'
import '@fontsource/zen-kaku-gothic-new/700.css'
import '@fontsource/zen-kaku-gothic-new/900.css'
import './styles/global.css'

export const createRoot = ViteReactSSG({ routes })
