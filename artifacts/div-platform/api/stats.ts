import { developers, templates } from './_lib/catalog.js';
import { methodNotAllowed, ok, withApi } from './_lib/http.js';
import { listPrefix } from './_lib/store.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  const bySpecialization: Record<string, number> = {};
  for (const dev of developers) {
    bySpecialization[dev.specialization] = (bySpecialization[dev.specialization] ?? 0) + 1;
  }

  let inquiryCount = 0;
  try {
    inquiryCount = (await listPrefix('inquiries/', 500)).length;
  } catch {
    inquiryCount = 0;
  }

  ok(res, {
    developers: developers.length,
    availableDevelopers: developers.filter((dev) => dev.available).length,
    templates: templates.length,
    bySpecialization,
    inquiries: inquiryCount,
  });
});
