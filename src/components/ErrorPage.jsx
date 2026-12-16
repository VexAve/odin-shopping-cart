import { Link } from "react-router";

function ErrorPage() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link href="/">Click here to go back home.</Link>
    </div>
  )
}

export default ErrorPage;
