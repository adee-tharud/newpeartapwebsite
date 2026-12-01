import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { default as fontUrl } from './assets/peartap/figtree-latin.woff2'

export function renderApp() {
  return renderToString(createElement(App))
}
