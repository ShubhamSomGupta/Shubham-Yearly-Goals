# Portfolio tabs and buttons

Use the control styles in `src/pages/dashboard/portfolio.css`. Year and section selectors navigate between review pages. Render them as links inside a named navigation region and set `aria-current="page"` on the current destination. Use native buttons for actions, `aria-pressed` for toggle buttons, and `details` with a `summary` for expandable review cards.

Place the year controls at the right edge of the identity bar. Apply depth to individual controls and leave the group surface flat. On narrow screens, allow the group to wrap to a right-aligned second row.

## Geometry

Give year links, section links and buttons 10px vertical and 16px horizontal padding, a 44px minimum height, a 14px corner radius and 1px reserved for the border. Use transparent borders on year and section tabs. Leave 8px between controls. At widths up to 650px, use 12px horizontal padding and allow the navigation to wrap. Keep padding, border width and font weight stable across states so adjacent labels stay in place.

## Interaction states

| State | Surface and depth | Additional cue |
| --- | --- | --- |
| Rest | Neutral surface with a small raised shadow | Dark label, borderless tab surface |
| Hover | Lighter surface and a broader raised shadow | Brighter surface on hover-capable devices |
| Pressed | Darker surface and inset shadow while held | Immediate background change |
| Current or toggled on | Tinted inset surface persists after release | Violet label and semantic current or pressed state |
| Keyboard focus | Keep the underlying state visible | 3px blue outline with a 2px offset |
| Disabled action | Flat surface without a shadow | Dashed border, muted label and native disabled behavior |

Keep control labels free of underlines in every state. In forced-colors mode, give selected tabs and toggles a system highlight border so selection stays visible alongside keyboard focus.

## Using depth

Use the page surface `#e8edf2`, primary text `#202e43`, selection accent `#453da5` and focus outline `#214cb1`. Raised controls have a light upper-left edge and a dark lower-right edge. Inset controls reverse that lighting. Reuse `--raised` for hover and `--inset` for pressed or selected states. Keyboard focus can coexist with selection.

The unlock card, annual review header and disclosure cards use borderless raised surfaces. Opening a card insets its summary and retains the directional disclosure marker. Keep the full summary clickable. PIN boxes use a borderless inset surface with a visible keyboard focus outline. During verification, disable them and announce progress. On failure, show error text and mark the fields invalid.

## Review checks

Tab through the controls and activate links with Enter or buttons with Enter and Space. Check that the current destination remains identifiable after focus moves, including with system high-contrast colors. At narrow widths, confirm that controls wrap without clipping their labels or focus outlines. Press and release a control under the pointer and confirm that adjacent controls stay still.
