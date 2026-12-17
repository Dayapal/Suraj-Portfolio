import slugify from 'slugify';

export async function generateUniqueSlug(Model, title, excludeId = null) {
  const baseSlug =
    slugify(title || 'untitled', { lower: true, strict: true, trim: true }) ||
    'untitled';
  let candidate = baseSlug;
  let counter = 1;

  while (true) {
    const query = { slug: candidate };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const exists = await Model.exists(query);
    if (!exists) return candidate;
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
}
