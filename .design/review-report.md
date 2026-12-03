# SU.EN — hierarchy and interaction review

## Direction
Preserve white/graphite surfaces, restrained red brand details, Syne and Inter, actual studio information, photographs and the slatted architectural intro. Apply the portfolio’s hierarchy principles, not its palette or illustration style.

## Priority stack
1. Primary: architecture proposition, real work imagery and one main action per region.
2. Secondary: studio explanation, project identity and contact brief.
3. Tertiary: dates, categories, image numbers and utility controls.

Headlines use the existing display scale; body text stays readable and bounded. Existing rules and neutral surfaces group related content. Action cues use arrows, labels, focus outlines and a restrained accent, without adding a new color.

## Findings and changes
- Desktop navigation hid all destinations behind Menu. Added visible Studio, Projects and Contact links, with current-page and hover/focus states. The native mobile menu remains.
- Contact’s primary action followed a long brief list, especially far down on phones. Moved Email the studio before the optional preparation list.
- Project photography had no closer-view interaction. Added labeled photograph buttons and a native full-screen dialog with Previous/Next, image count, keyboard arrows, Escape and restored focus/scroll state.
- Theme control was icon-only without a visible explanatory cue. Added a compact hover/focus label using its accessible name.
- Plan/elevation control’s accessible label did not reflect its reversed state. Made it state-specific.

## Visual assessment
The monochrome layouts already have strong separation and a clear primary action style. Preserve them. Photographs remain the focal artifacts; avoid decorative effects competing with the work. This is a screenshot-based assessment; no simulated 10px blur or formal accessibility certification is claimed.

## Verification
Pending local build and browser checks. Test home intro/skip, navigation, themes, project filtering and search, photo viewer including keyboard and focus return, contact link, and narrow-screen overflow before push.

Mobile refinements keep View project text visible on cards, reduce excess space before the contact action, and use at least 48px photo-viewer controls. Viewer images load only while open, with loading/error feedback. No new animation library or color palette was introduced.
