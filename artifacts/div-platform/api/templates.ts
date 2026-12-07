import { templates } from './_lib/catalog.js';
import { methodNotAllowed, ok, queryValue, withApi } from './_lib/http.js';

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  const q = (queryValue(req, 'q') ?? '').trim().toLowerCase();
  const category = (queryValue(req, 'category') ?? '').trim().toLowerCase();

  let rows = templates.slice();

  if (q) {
    rows = rows.filter((tpl) =>
      [tpl.name, tpl.category, tpl.description, ...tpl.features].join(' ').toLowerCase().includes(q),
    );
  }
  if (category && category !== 'all') {
    rows = rows.filter((tpl) => tpl.category.toLowerCase() === category);
  }

  ok(res, {
    count: rows.length,
    total: templates.length,
    filters: { q, category },
    templates: rows,
  });
});
