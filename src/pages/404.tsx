import { component } from 'jango-web';
import { Link } from 'jango-web/router';

export const metadata = {
  title: 'Page not found · Fumaly',
  description: 'This page does not exist.',
};

export default component(function NotFound() {
  return (
    <>
      <p>
        <strong>404</strong>. This page doesn't exist.
      </p>
      <p>
        <Link href="/">Back to Fumaly</Link>
      </p>
    </>
  );
});
