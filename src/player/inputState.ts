/**
 * Shared analog movement input from the on-screen joystick.
 *
 * Plain singleton (not React state) so the joystick can write it on every
 * touch-move and the render loop can read it each frame with no re-renders.
 * Range is roughly [-1, 1] on each axis: +x = strafe right, +y = forward.
 * Keyboard input is combined with this in Player.
 */
export const moveInput = { x: 0, y: 0 };
