import { ok, withApi } from './_lib/http';
import { storageMode } from './_lib/store';

export default withApi(async (_req, res) => {
  ok(res, {
    status: 'ok',
    service: 'div-api',
    version: '1.0.0',
    storage: storageMode(),
    time: new Date().toISOString(),
  });
});
