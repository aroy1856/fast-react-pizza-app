import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import LinkButton from './LinkButton';

function Error() {
  const err = useRouteError();

  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>
        {isRouteErrorResponse(err)
          ? err.data
          : (err as Error).message || JSON.stringify(err)}
      </p>
      <LinkButton to="-1">&larr; Go back</LinkButton>
    </div>
  );
}

export default Error;
