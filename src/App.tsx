import {
	HotkeysProvider,
	useHotkey,
	useHotkeyRegistrations,
} from "@tanstack/react-hotkeys";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";

function ShortcutsBar() {
	const { hotkeys } = useHotkeyRegistrations();

	return (
		<ul>
			{hotkeys.map((hotkey) => (
				<li key={hotkey.id}>
					{hotkey.hotkey}: {hotkey.options.meta?.name ?? "(no name)"}
				</li>
			))}
		</ul>
	);
}

function HotkeyOwner() {
	const [count, setCount] = useState(0);

	useHotkey(
		"A",
		() => {
			setCount((value) => value + 1);
		},
		{
			enabled: count % 2 === 0,
			meta: { name: `Increment (${count})` },
		},
	);

	return (
		<button type="button" onClick={() => setCount((value) => value + 1)}>
			count: {count}
		</button>
	);
}

function App() {
	return (
		<HotkeysProvider>
			<HotkeyOwner />
			<ShortcutsBar />
		</HotkeysProvider>
	);
}

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
