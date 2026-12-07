import { prisma } from '../db.js';
import { CREATOR_DEFAULTS } from '../../../shared/creator.js';

export async function getCreator() {
  const row = await prisma.setting.findUnique({ where: { key: 'creatorProfile' } });
  return { ...CREATOR_DEFAULTS, ...(row ? JSON.parse(row.value) : {}) };
}

export async function saveCreator(values, actorId) {
  const data = { value: JSON.stringify(values), updatedById: actorId };
  await prisma.setting.upsert({ where: { key: 'creatorProfile' }, update: data, create: { key: 'creatorProfile', ...data } });
}
