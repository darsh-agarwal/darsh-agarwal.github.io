import { person } from '../data/profile';
import { withBasePath } from './sitePaths';

export function downloadResume() {
  const link = document.createElement('a');
  link.href = withBasePath(person.resumeFile);
  link.download = person.resumeDownloadName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
