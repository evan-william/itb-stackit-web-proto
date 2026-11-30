import {LazyMotion,domAnimation} from 'motion/react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import './styles/base.css'
import './styles/cinema.css'
import './styles/polish.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<LazyMotion features={domAnimation} strict><App/></LazyMotion>)


