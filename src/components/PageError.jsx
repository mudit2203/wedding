import { Component } from 'react'
import PageHeader from './PageHeader.jsx'

/**
 * If a page fails (its code didn't arrive on a weak connection, or an old
 * browser trips over something), show a gentle message with a way to try
 * again, instead of a blank screen. The rest of the site keeps working.
 */
export default class PageError extends Component {
  state = { failed: false, page: this.props.page }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  // Moving to another page clears the message.
  static getDerivedStateFromProps({ page }, state) {
    return page === state.page ? null : { failed: false, page }
  }

  componentDidCatch(error) {
    console.error(error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <PageHeader hindi="क्षमा करें" title="This page didn’t load" intro="Please check your connection and try again.">
        <p className="page-header__action">
          <button type="button" className="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </p>
      </PageHeader>
    )
  }
}
