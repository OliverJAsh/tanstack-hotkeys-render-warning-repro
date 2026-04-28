# TanStack Hotkeys Render Warning Reproduction

This is a reduced reproduction for a React warning triggered when one component subscribes to hotkey registrations with `useHotkeyRegistrations()` while another component calls `useHotkey()`.

## Steps

```sh
npm install
npm run dev
```

Open the page in a browser.

## Expected

The hotkey registration updates without React warnings.

## Actual

React logs:

```text
Cannot update a component (`ShortcutsBar`) while rendering a different component (`HotkeyOwner`).
```

This reproduces during initial page load. Clicking the `count` button can also cause the same class of update because it changes the registered hotkey options.

## Why This Appears To Happen

`useHotkeyRegistrations()` subscribes `ShortcutsBar` to the global hotkey registration store.

After `useHotkey()` has registered a hotkey, it synchronizes callback/options during render:

```ts
if (registrationRef.current?.isActive) {
  registrationRef.current.callback = callback
  registrationRef.current.setOptions(optionsWithoutTarget)
}
```

`setOptions(...)` updates the registration store during `HotkeyOwner` render. Because `ShortcutsBar` is subscribed to that store, React reports an update to `ShortcutsBar` while rendering `HotkeyOwner`.

## Environment

- `@tanstack/react-hotkeys`: `0.10.0`
- React: latest
