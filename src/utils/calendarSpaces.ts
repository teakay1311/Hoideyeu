/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function chooseActiveCalendarSpaceId(
  availableSpaceIds: string[],
  preferredSpaceId?: string | null,
  rememberedSpaceId?: string | null
) {
  if (preferredSpaceId && availableSpaceIds.includes(preferredSpaceId)) return preferredSpaceId;
  if (rememberedSpaceId && availableSpaceIds.includes(rememberedSpaceId)) return rememberedSpaceId;
  return availableSpaceIds[0] || null;
}
