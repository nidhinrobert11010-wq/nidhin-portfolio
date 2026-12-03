import { redirect } from '@remix-run/cloudflare';

export function loader() {
  return redirect('/resume', 301);
}

export { Resume as default, meta } from '../resume/resume';
