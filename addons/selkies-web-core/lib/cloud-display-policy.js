/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

/**
 * Deployment policy for the cloud-game stream's framebuffer.
 *
 * The Windows host cannot make its real desktop follow `r,WxH`: `r` only
 * retargets the encoder, while the pipeline keeps comparing the requested
 * frame with the actual desktop and rebuilds every frame when they differ.
 * A cloud game has exactly one desktop, so the client pins its request to that
 * size instead. This is intentionally a frontend-only switch: turning
 * `enabled` off restores both the old window-following path and the manual
 * resolution handlers, which are left intact below. Keep the value in sync
 * with the panel that renders those handlers (dashboard's Sidebar.jsx imports
 * this same module).
 */
export const CLOUD_FIXED_RESOLUTION = Object.freeze({
  enabled: true,
  width: 1920,
  height: 1080,
});

/** Whether this deployment forbids the user from choosing another size. */
export function isCloudResolutionLocked() {
  return CLOUD_FIXED_RESOLUTION.enabled;
}

/** `WxH` for the `r` control message. */
export function cloudResolutionString() {
  return `${CLOUD_FIXED_RESOLUTION.width}x${CLOUD_FIXED_RESOLUTION.height}`;
}
