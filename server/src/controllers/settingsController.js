import { WebsiteSettings } from '../models/WebsiteSettings.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { settingsUpdateSchema } from '../validators/schemas.js';

export const getPublicSettings = asyncHandler(async (_req, res) => {
  let settings = await WebsiteSettings.findOne({ key: 'main' }).lean();
  if (!settings) {
    settings = await WebsiteSettings.create({ key: 'main' });
  }
  res.json({ success: true, data: settings });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const parsed = settingsUpdateSchema.parse(req.body);

  let settings = await WebsiteSettings.findOne({ key: 'main' });
  if (!settings) {
    settings = new WebsiteSettings({ key: 'main' });
  }

  for (const [key, value] of Object.entries(parsed)) {
    if (value !== undefined) {
      if (
        typeof value === 'object' &&
        !Array.isArray(value) &&
        settings[key] &&
        typeof settings[key] === 'object'
      ) {
        Object.assign(settings[key], value);
      } else {
        settings[key] = value;
      }
    }
  }

  await settings.save();
  res.json({ success: true, data: settings });
});
