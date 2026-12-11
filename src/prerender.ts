import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import PrivacyPolicyPage from './sections/PrivacyPolicyPage'
import TermsPage from './sections/TermsPage'

export { default as fontUrl } from './assets/peartap/figtree-latin.woff2'

export function renderApp() {
  return renderToString(createElement(App))
}

export function renderPrivacyPolicy() {
  return renderToString(createElement(PrivacyPolicyPage))
}

export function renderTerms() {
  return renderToString(createElement(TermsPage))
}
