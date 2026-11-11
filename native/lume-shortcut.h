#ifndef LUME_SHORTCUT_H
#define LUME_SHORTCUT_H
#include <stdbool.h>
// macOS can strip the Fn flag from a Space key event. Keep the physical
// Fn state observed in flagsChanged until its matching release arrives.
static inline bool lumeShouldLatch(bool enabled, bool fnHeld, bool eventHasFn) {
    return enabled && (fnHeld || eventHasFn);
}
// Own both edges once a Fn press is captured, even if shortcuts are paused
// before release. Never send an orphan release to the system.
static inline bool lumeConsumeFn(bool enabled, bool pressed, bool *captured) {
    if (pressed) { *captured = enabled; return *captured; }
    bool consume = *captured;
    *captured = false;
    return consume;
}
#endif
