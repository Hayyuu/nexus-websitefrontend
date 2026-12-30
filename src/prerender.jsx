import { renderToString } from 'react-dom/server'
import App from './App'
export { site, seo } from './site'
export const render = (page) => renderToString(<App page={page} />)
