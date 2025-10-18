import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className="page" aria-labelledby="not-found-heading">
      <header className="page-header">
        <h1 id="not-found-heading">We couldn’t find that page</h1>
        <p>The page you’re looking for may have been moved or no longer exists.</p>
      </header>
      <p>
        Head back to the{' '}
        <Link className="inline-link" to="/">
          home page
        </Link>{' '}
        or explore our{' '}
        <Link className="inline-link" to="/services">
          services
        </Link>{' '}
        to keep browsing.
      </p>
    </div>
  )
}

export default NotFoundPage
