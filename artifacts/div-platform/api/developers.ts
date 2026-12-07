import { developers } from './_lib/catalog.js';
import { methodNotAllowed, ok, queryValue, withApi } from './_lib/http.js';

function priceFloor(range: string): number {
  const match = /\d[\d,]*/.exec(range);
  return match ? Number(match[0].replace(/,/g, '')) : Number.MAX_SAFE_INTEGER;
}

export default withApi(async (req, res) => {
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  const q = (queryValue(req, 'q') ?? '').trim().toLowerCase();
  const specialization = (queryValue(req, 'specialization') ?? '').trim().toLowerCase();
  const available = (queryValue(req, 'available') ?? '').trim().toLowerCase();
  const sort = (queryValue(req, 'sort') ?? 'rating').trim().toLowerCase();

  let rows = developers.slice();

  if (q) {
    rows = rows.filter((dev) =>
      [dev.name, dev.title, dev.specialization, dev.bio].join(' ').toLowerCase().includes(q),
    );
  }
  if (specialization && specialization !== 'all') {
    rows = rows.filter((dev) => dev.specialization.toLowerCase() === specialization);
  }
  if (available === 'true' || available === 'false') {
    const want = available === 'true';
    rows = rows.filter((dev) => dev.available === want);
  }

  if (sort === 'reviews') rows.sort((a, b) => b.reviewCount - a.reviewCount);
  else if (sort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'price') rows.sort((a, b) => priceFloor(a.pricePerProject) - priceFloor(b.pricePerProject));
  else rows.sort((a, b) => b.rating - a.rating);

  ok(res, {
    count: rows.length,
    total: developers.length,
    filters: { q, specialization, available, sort },
    developers: rows,
  });
});
