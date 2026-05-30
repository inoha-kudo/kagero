import manifest from 'kagero/root-view';
import { kageroServiceWorker } from '../service-worker';
import { rootView } from './root-view';

export default kageroServiceWorker({
    version: manifest.version,
    rootView: rootView(manifest),
});
