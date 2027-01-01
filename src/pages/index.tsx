import { component, useHead } from 'jango-web';

export const metadata = {
  title: 'Fumaly',
  description: 'Fumaly is a software company that builds open-source developer tools.',
};

const projects = [
  { name: 'Harmus', href: 'https://github.com/fumaly/harmus' },
  { name: 'Jango', href: 'https://jango.js.org' },
  { name: 'Zag', href: 'https://github.com/fumaly/zag' },
];

export default component(function Home() {
  useHead({ link: [{ rel: 'canonical', href: 'https://fumaly.com/' }] });

  return (
    <>
      <p>
        <strong>Fumaly</strong>, is a software company that builds open-source developer tools.
      </p>

      <p>We work on the following open-source projects:</p>
      <ul>
        {projects.map((project) => (
          <li key={project.name}>
            <a href={project.href}>
              <strong>{project.name}</strong>
            </a>
          </li>
        ))}
      </ul>

      <p>
        You can <a href="https://x.com/fumalyco">follow us on X</a> or contact us via{' '}
        <a href="mailto:team@fumaly.com">email</a> if you have any questions.
      </p>
    </>
  );
});
