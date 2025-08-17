import { useFetcher } from 'react-router-dom';
import Button from '../../ui/Button';

export default function UpdateOrder() {
  const fetcher = useFetcher();
  return (
    <fetcher.Form className="text-right" method="PATCH">
      <Button type="primary">Make priority</Button>
    </fetcher.Form>
  );
}
