# Neighbourly — Project Audit

## 1. Lighthouse Baseline (Before Fixes)

Lighthouse was run in Chrome DevTools using the Mobile configuration.

| Category | Score |
| Performance | 86 |
| Accessibility | 56 |
| Best Practices | 77 |
| SEO | 82 |

Additional Performance Metrics:

| Metric | Result |
| First Contentful Paint (FCP) | 1.1 s |
| Largest Contentful Paint (LCP) | 1.1 s |
| Total Blocking Time (TBT) | 900 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 1.3 s |


---

## 2. Audit Findings

### Finding 1 – HTML document has no language attribute

- **What:** The HTML document does not specify its primary language.

- **Where:** `index.html`, on the opening `html` element. (index.html:2)

- **Evidence:** Lighthouse Accessibility reports: "The html element does not have a [lang] attribute."

- **Who it affects:** Visitors using screen readers, text-to-speech tools, and translation tools.

- **Root cause:** The opening html element does not include a `lang` attribute to identify the page language.

- **Severity:** Medium (assistive technologies may not identify the correct language for reading the page).

### Finding 2 – Navigation items are not keyboard accessible

- **What:** The navigation items cannot be reached or activated using the keyboard's Tab and Enter keys.

- **Where:** `index.html`, inside the header navigation. (index.html:14)

- **Evidence:** The navigation item is a `div` with an `onclick` handler instead of a semantic link. During keyboard testing, the navigation items could not be reached through the Tab key.

- **Who it affects:** Visitors who use a keyboard or assistive technologies to navigate the website.

- **Root cause:** The navigation items use non-interactive `div` elements instead of anchor elements with valid `href` attributes.

- **Severity:** Medium (keyboard users may be unable to navigate to important sections of the website).

### Finding 3 – Missing main landmark

- **What:** The page does not have a semantic main landmark for its primary content.

- **Where:** `index.html`, where the main content container begins. (index.html:22)

- **Evidence:** Lighthouse Accessibility reports: "Document does not have a main landmark."

- **Who it affects:** Visitors using screen readers and keyboard navigation who rely on landmarks to navigate the page.

- **Root cause:** The main page content is wrapped in a `div` element instead of a semantic `main` element.

- **Severity:** Medium (assistive technology users may have difficulty identifying and navigating directly to the main content).

### Finding 4 – Email field does not validate email format

- **What:** The email field accepts invalid email formats because it is defined as a regular text input.

- **Where:** `index.html`, inside the RSVP form. (index.html:41)

- **Evidence:** During testing, entering an invalid email address does not trigger the browser's built-in email validation.

- **Who it affects:** Visitors submitting an RSVP with an incorrectly formatted email address.

- **Root cause:** The email input uses `type="text"` instead of `type="email"`.

- **Severity:** Medium (incorrect email addresses may be submitted without basic browser validation).

### Finding 5 – Event selection dropdown has no associated label

- **What:** The event selection dropdown does not have an associated label explaining its purpose.

- **Where:** `index.html`, inside the RSVP form. (index.html:42)

- **Evidence:** Lighthouse Accessibility reports: "Select elements do not have associated label elements." The dropdown currently has no visible or programmatic label.

- **Who it affects:** Visitors who use screen readers or other assistive technologies to complete the RSVP form.

- **Root cause:** The select element does not have an associated HTML label element.

- **Severity:** Medium (users relying on assistive technologies may not understand the purpose of the dropdown).

### Finding 6 – Keyboard focus indicator is removed

- **What:** Interactive elements do not show a visible focus indicator when users navigate the page with a keyboard.

- **Where:** `css/style.css`, inside the `*:focus` CSS rule. (style.css:10)

- **Evidence:** The browser does not display a visible outline when navigating interactive elements using the Tab key. The CSS rule sets `outline: none` for all focused elements.

- **Who it affects:** Keyboard users and visitors who cannot or prefer not to use a mouse.

- **Root cause:** The global focus rule removes the default browser outline without providing an alternative focus style.

- **Severity:** Medium (keyboard users may lose track of which element is currently selected).

### Finding 7 – Fixed-width layout is not responsive

- **What:** The main content container has a fixed width of 1100 pixels, which does not adapt to smaller screen sizes.

- **Where:** `css/style.css`, inside the `.container` CSS rule. (style.css:58)

- **Evidence:** When testing the website at a mobile viewport width of 375 pixels, the computed container width remains 1100 pixels.

- **Who it affects:** Visitors using mobile phones and smaller screens.

- **Root cause:** The container uses a fixed pixel width instead of a flexible width with a maximum width and responsive sizing.

- **Severity:** Medium (the page layout does not fit properly on smaller screens, making content harder to view and use).

### Finding 8 – Event cards have fixed dimensions

- **What:** Event cards use fixed width and height values, which may cause layout and content display problems on smaller screens.

- **Where:** `css/style.css`, inside the `.card` CSS rule. (style.css:90)

- **Evidence:** The event cards use a fixed width of 340 pixels and a fixed height of 260 pixels, with additional padding and margins. These dimensions do not adapt to different screen sizes.

- **Who it affects:** Visitors using mobile devices or smaller browser windows.

- **Root cause:** The card layout uses fixed pixel dimensions instead of flexible sizing and responsive layout rules.

- **Severity:** Medium (cards may not fit smaller screens properly, and longer event descriptions may be cut off).

### Finding 9 – RSVP form fields have fixed width

- **What:** The RSVP form fields use a fixed width of 500 pixels, which can exceed the available space on smaller screens.

- **Where:** `css/style.css`, inside the RSVP form input, select, and textarea CSS rules. (style.css:130)

- **Evidence:** At a mobile viewport width of 375 pixels, the form fields retain their fixed 500-pixel width, plus padding and borders.

- **Who it affects:** Visitors using mobile phones and smaller screens to submit an RSVP.

- **Root cause:** The form controls use a fixed pixel width instead of a flexible width that adapts to the available container space.

- **Severity:** Medium (form fields may extend beyond the visible content area and make the form difficult to use on mobile devices).

### Finding 10 – Missing error handling for events data

- **What:** The application does not handle errors when loading the events data fails.

- **Where:** `js/app.js`, inside the `loadEvents()` function. (app.js:12)

- **Evidence:** The `loadEvents()` function fetches `data/events.json`, but there is no `.catch()` block to handle a failed request. There is also no user-friendly error message if the events cannot be loaded.

- **Who it affects:** Visitors who cannot load the events because of a network problem or a missing data file.

- **Root cause:** The fetch request does not include error handling for network failures or unsuccessful HTTP responses.

- **Severity:** High (if the events data cannot be loaded, visitors cannot browse available events or register for them).

### Finding 11 – Events are not sorted chronologically

- **What:** Events are not displayed in chronological order. Some later events appear before earlier events.

- **Where:** `js/app.js`, inside the `sortEvents()` function. (app.js:25)

- **Evidence:** The event cards show dates in an incorrect order. For example, January 16, 2027 appears before January 9, 2027, and December 10, 2026 appears before December 12, 2026.

- **Who it affects:** Visitors who want to find upcoming events by date.

- **Root cause:** The sorting function compares the date values as text strings instead of converting them into actual date values before comparison. This causes incorrect ordering for dates written in a format such as "Dec 10, 2026".

-**Severity:** Medium (visitors may have difficulty finding events in the correct date order).

### Finding 12 – Event availability is displayed incorrectly

- **What:** All event cards display "0 spots left", even when some events have available spots.

- **Where:** `js/app.js`, inside the `renderEvents()` function. (app.js:38)

- **Evidence:** When viewing the event cards, all events show "0 spots left", regardless of their actual availability in `events.json`.

- **Who it affects:** Visitors who want to know whether an event still has available spaces.

- **Root cause:** The condition uses the assignment operator (`=`) instead of a comparison operator (`===`). This changes `ev.spotsLeft` to zero instead of checking its value.

- **Severity:** High (visitors receive incorrect availability information and may decide not to attend an event).

### Finding 13 – Event RSVP action is not keyboard accessible

- **What:** The RSVP action on each event card cannot be reached or activated using the keyboard.

- **Where:** `js/app.js`, inside the `renderEvents()` function. (app.js:49)

- **Evidence:** The RSVP action is created using a `div` with an `onclick` handler instead of a semantic button. During keyboard testing, it could not be reached using the Tab key.

- **Who it affects:** Visitors who use a keyboard or assistive technologies to interact with event cards.

- **Root cause:** The RSVP action uses a non-interactive `div` element instead of a button.

- **Severity:** Medium (keyboard users may not be able to select an event and proceed to the RSVP form).

### Finding 14 – Search is case-sensitive

- **What:** Searching for "pottery" returns no results, but searching for "Pottery" works.

- **Where:** `js/app.js`, inside the search input event listener. (app.js:72)

- **Evidence:** Typing "pottery" in the search field displays no results. Typing "Pottery" displays the Intro to Pottery event. No Console errors appear.

- **Who it affects:** Visitors who type search terms using lowercase letters.

- **Root cause:** The `includes()` method compares strings case-sensitively. The search term and event title are not converted to the same letter case before comparison.

- **Severity:** Medium (the search feature works, but visitors may not find events if they use different letter cases).

### Finding 15 – Category filter does not work consistently

- **What:** Clicking the category button text makes all event cards disappear. Clicking the button outside the text works correctly.

- **Where:** `js/app.js`, inside the category filter click event listener. (app.js:83)

- **Evidence:** Clicking the whitespace inside a filter button displays the correct events. Clicking the text inside the same button displays no events.

- **Who it affects:** Visitors who use category filters to find specific types of community events.

- **Root cause:** The code uses `e.target.dataset.category`. When a visitor clicks the nested `span` element, `e.target` refers to the span instead of the button. The category value is therefore undefined.

- **Severity:** Medium (the category filter works only when visitors click certain areas of the button).

### Finding 16 – Weather request uses HTTP instead of HTTPS

- **What:** The weather API request uses an insecure HTTP connection instead of HTTPS.

- **Where:** `js/app.js`, inside the `loadWeather()` function. (app.js:100)

- **Evidence:** Lighthouse Best Practices reports an insecure request. The Network panel confirms that the weather API request uses an HTTP URL.

- **Who it affects:** Visitors using the website, especially when accessing it through an HTTPS connection.

- **Root cause:** The API URL starts with `http://` instead of `https://`.

- **Severity:** Medium (the insecure request can cause browser security warnings and may create problems when the website is deployed over HTTPS).

### Finding 17 – Weather data does not display

- **What:** The weather section displays "Loading weather…" instead of the current temperature.

-**Where:** `js/app.js`, inside the `loadWeather()` function. (app.js:102)

- **Evidence:** The browser Console shows a TypeError: `Cannot read properties of undefined (reading 'temperature_2m')`. The weather API request succeeds and returns temperature data.

- **Who it affects:** Anyone visiting the website who wants to check the current weather at the community centre.

- **Root cause:** `response.json()` returns a Promise. The code tries to access `data.current.temperature_2m` before the Promise has resolved.

- **Severity:** Medium (the weather feature does not work, but visitors can still browse events and submit RSVPs).

### Finding 18 – RSVP form does not stop after invalid input

- **What:** When a visitor submits the RSVP form without entering a name, an alert appears, but the form submission does not stop.

- **Where:** `js/app.js`, inside the RSVP form submit event listener. (app.js:114)

- **Evidence:** Submitting the form with the name field empty displays the alert "Please enter your name". However, the page still reloads or returns to the top.

- **Who it affects:** Visitors who accidentally submit the RSVP form without entering their name.

- **Root cause:** The validation displays an alert but does not stop the remaining code from running. The form's default submission behavior is also not prevented with `e.preventDefault()`.

-**Severity:** Medium (invalid submissions may continue and cause unexpected page reloads).

### Finding 19 – RSVP data is not saved correctly

- **What:** RSVP information is not saved in a valid format, causing an error when the application tries to display recent RSVPs.

- **Where:** `js/app.js`, inside the RSVP form submit event listener. (app.js:124)

- **Evidence:** After submitting the RSVP form, the Console displays a JSON parsing error: `"[object Object]" is not valid JSON`. Recent RSVPs are not displayed correctly after the page reloads.

- **Who it affects:** Visitors who submit an RSVP and want to see their recent registrations.

- **Root cause:** The `localStorage.setItem()` method stores the `rsvps` array as a string without converting it to JSON. The application later uses `JSON.parse()` to read the saved data, which causes an error.

- **Severity:** High (the invalid stored data prevents the recent RSVP feature from working correctly).

## 3. Notes on Performance and Security

- Lighthouse reported a Total Blocking Time of 900 ms.
- The long-task report attributed 871 ms to first-party resources, including `index.html` and `js/app.js`. Browser extensions also appeared in the original trace.
- The project JavaScript file was approximately 3.9 KiB in the Treemap.
- Lighthouse also reported recommendations related to CSP, HSTS, COOP, clickjacking protection, and Trusted Types. These require further review of the production hosting configuration before treating them as confirmed application vulnerabilities.
- A demo newsletter key is hard-coded and logged in the JavaScript file. The value is explicitly marked as a demo key, so no real credential exposure has been established.

## 4. Audit Summary

The audit identified issues across these areas:

- Structure and Accessibility
- Layout and Responsive Design
- JavaScript Logic
- DOM and Interaction
- Data and Async
- Security
- Performance

The findings will be addressed in priority order. All high-severity findings must be fixed before release. Medium- and low-severity findings will be fixed or documented with a reason.