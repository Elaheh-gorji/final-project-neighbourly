# Neighbourly – Community Centre Events Website

## About the Project

Neighbourly is a website for a local community centre. It helps community members discover upcoming events, explore activities, and register for events they are interested in.

The goal of this project is to improve the website's usability, accessibility, responsiveness, and overall user experience.

## Live Website

[View the Live Website](https://final-project-neighbourly.vercel.app/)

## Getting Started

### Run Locally

1. Clone this repository:
   ```
   git clone https://github.com/Elaheh-gorji/final-project-neighbourly.git
   ```

2. Open the project folder in Visual Studio Code.

3. Install and use the Live Server extension in VS Code.

4. Right-click `index.html` and select **Open with Live Server**.

## Lighthouse Scores

The following scores show the website's performance before and after fixing the reported issues.

| Category | Before | After |
|---|---:|---:|
| Performance | 86 | 98 |
| Accessibility | 56 | 89 |
| Best Practices | 77 | 96 |
| SEO | 82 | 82 |

The Lighthouse audit was performed in Mobile mode.

The results show improvements in Performance, Accessibility, and Best Practices. The SEO score remained unchanged.

## Decision Log

### 1. Responsive Event Layout

- **Options considered:** Using Flexbox or CSS Grid.
- **Decision:** I chose CSS Grid.
- **Reason:** CSS Grid made it easier to display event cards in two columns on larger screens and one column on smaller screens.

### 2. Responsive Form Fields

- **Options considered:** Keeping fixed-width fields or using flexible widths.
- **Decision:** I chose `width: 100%` with `max-width: 500px`.
- **Reason:** This allows form fields to fit smaller screens while keeping a maximum width on larger screens.

### 3. Keyboard Accessibility

- **Options considered:** Keeping the RSVP action as a clickable `div` or using a semantic HTML button.
- **Decision:** I chose a `button` element.
- **Reason:** Buttons support keyboard interaction by default, making the RSVP action easier to use for people who navigate with a keyboard.

### 4. Weather API Security

- **Options considered:** Keeping the HTTP request or changing it to HTTPS.
- **Decision:** I chose HTTPS.
- **Reason:** HTTPS provides a secure connection and avoids insecure content warnings on the website.
## Challenges & Solutions

### 1. Weather Data Not Displaying

- **Challenge:** The weather section remained stuck on "Loading weather..." because the response from the API was not handled correctly.
- **Solution:** I used `.then()` to wait for the JSON response before accessing the weather data.

### 2. RSVP Button Not Working with Keyboard

- **Challenge:** Users could not properly access the RSVP action using keyboard navigation because it was created with a clickable `div`.
- **Solution:** I replaced the `div` with a semantic `button` element and updated its CSS to keep the original appearance.

### 3. Event Search Was Case-Sensitive

- **Challenge:** Searching for an event using different letter cases did not always return the expected results.
- **Solution:** I used `toLowerCase()` on both the event title and the search term to make the search case-insensitive.

### 4. Event Cards Were Not Responsive

- **Challenge:** Event cards did not adapt properly to different screen sizes.
- **Solution:** I used CSS Grid to display two columns on larger screens and one column on smaller screens.
## Custom Feature: Save Events

### Purpose

The Save Events feature allows visitors to save events they are interested in and view them later in a separate section called "My Saved Events".

### How It Works

1. **Loading Events:** The website loads event information from the `events.json` file using the `fetch()` method. Each event has a unique ID that is used to identify it.

2. **Displaying Events:** The `renderEvents(list)` function displays event cards on the page. Each card includes a Save Event button, allowing users to save events they are interested in.

3. **Creating a Variable for Saved Events:**

First, I created a new array called `savedEvents` in my JavaScript file.

I already had two arrays:
- `events` stores all event information.
- `rsvps` stores registration information.

I added `savedEvents` to keep track of the events that users want to save.

Instead of storing all the event information again, I only store the unique IDs of saved events.

For example, if a user saves events with IDs 1, 3, and 7, the array will look like this:

```javascript
savedEvents = [1, 3, 7];
```

I chose this approach because the full event information is already available in the `events` array. I can use the saved IDs to find the complete information whenever I need it.

This also helps avoid storing duplicate event information.

4. **Saving Events:** When a user saves an event, its unique ID is stored in the browser's `localStorage`. This allows the website to remember saved events between visits.

### Who It Helps and Why

This feature helps community centre members and visitors who find interesting events but are not ready to register immediately. Instead of searching for the same event again, they can save it and easily find it later.

### User Actions

- Visitors can save events from their event cards.
- Saved events appear in the "My Saved Events" section.
- Visitors can remove events from their saved list.
- Saved events remain available between visits, even after the browser is closed or the page is refreshed.

### Edge Cases

- **Loading:** Show a loading message while saved events are being prepared.
- **Empty:** Show a helpful message when no events have been saved.
- **Error:** Handle invalid or corrupted saved data.
- **Invalid input:** Prevent invalid or non-existing event IDs from being saved.


