import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/baloo-2/400.css'
import '@fontsource/baloo-2/700.css'
import '@fontsource/baloo-2/800.css'
import './index.css'
import App from './App'
import { seo } from './site'

const root = document.getElementById('root')
const { page } = document.body.dataset

if (root.firstElementChild) hydrateRoot(root, <App page={page} />)
else {
  document.title = seo[page].title
  createRoot(root).render(<App page={page} />)
}
