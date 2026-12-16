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
| Accessibility | 56 | 95 |
| Best Practices | 77 | 96 |
| SEO | 82 | 91 |

The Lighthouse audit was performed in Mobile mode.

The results show improvements in all four Lighthouse categories: Performance, Accessibility, Best Practices, and SEO.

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

Sometimes, visitors find an interesting event but are not ready to register for it immediately. This feature gives them the option to save the event and return to it later without searching for it again.

I used JavaScript and the browser's `localStorage` to implement this feature. Saved events remain available even after the page is refreshed or the browser is closed.

### How It Works

#### Step 1: Loading Event Data

First, the website loads event information from the `events.json` file using the JavaScript `fetch()` method.

```javascript
function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Failed to load events');
      }
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();

      loadSavedEvents();

      renderEvents(events);
      renderSavedEvents();
      fillEventSelect();
    })
    .catch(function (error) {
      console.error("Error loading events:", error);
      document.getElementById('events').textContent =
        'Sorry, events could not be loaded. Please try again later.';
    });
}
```

**How this code works:**

- `fetch('data/events.json')` requests the event data from the JSON file.
- `response.ok` checks whether the request was successful.
- If the request fails, `throw new Error()` creates an error.
- `response.json()` converts the response into JavaScript data.
- `events = data` stores the event information in the `events` array.
- `sortEvents()` sorts the events by date.
- `loadSavedEvents()` loads the previously saved event IDs from `localStorage`.
- `renderEvents(events)` displays all event cards.
- `renderSavedEvents()` displays the saved events.
- `fillEventSelect()` adds the available events to the RSVP form.
- `.catch()` handles errors and displays an error message if the event data cannot be loaded.

**Why I used this approach:**

The saved event IDs must be compared with the actual event data. Therefore, I first load the events from the JSON file and then load the saved IDs. This allows the application to find the complete information for each saved event.

#### Step 2: Creating a Variable for Saved Events

First, I created a new array called `savedEvents` in my JavaScript file.

```javascript
var events = [];
var rsvps = [];
var savedEvents = [];
```

I already had two arrays:

- `events` stores all event information.
- `rsvps` stores registration information.

I added `savedEvents` to keep track of the events that users want to save.

Instead of storing all the event information again, I only store the unique IDs of saved events.

For example, if a user saves events with IDs 1, 3, and 7, the array will look like this:

```javascript
savedEvents = [1, 3, 7];
```

**Why I used an array of IDs:**

The full event information is already available in the `events` array. I can use each saved ID to find the corresponding event whenever I need its title, date, location, category, or description.

This approach avoids storing duplicate event information and keeps the saved data simple.

#### Step 3: Loading Previously Saved Events

I created a function called `loadSavedEvents()` to retrieve saved event IDs from `localStorage`.

```javascript
function loadSavedEvents() {
  try {
    var storedEvents = JSON.parse(localStorage.getItem('savedEvents')) || [];

    if (!Array.isArray(storedEvents)) {
      throw new Error('Invalid saved events data');
    }

    savedEvents = [];

    for (var i = 0; i < storedEvents.length; i++) {
      for (var j = 0; j < events.length; j++) {
        if (storedEvents[i] === events[j].id) {
          savedEvents.push(storedEvents[i]);
          break;
        }
      }
    }
  } catch (error) {
    console.error('Error loading saved events:', error);
    savedEvents = [];
  }
}
```

**How this code works:**

1. `localStorage.getItem('savedEvents')` retrieves the saved data from the browser.
2. `JSON.parse()` converts the stored JSON string back into a JavaScript value.
3. `|| []` provides an empty array if there is no saved data.
4. `Array.isArray(storedEvents)` checks whether the retrieved data is actually an array.
5. `savedEvents = []` resets the current array before loading the saved IDs.
6. The outer `for` loop goes through the IDs retrieved from `localStorage`.
7. The inner `for` loop checks each ID against the IDs in the `events` array.
8. `===` compares the two IDs using strict equality.
9. If an ID matches an existing event, `push()` adds it to the `savedEvents` array.
10. `break` stops the inner loop once the matching event is found.

**Why I used this approach:**

The website should only display saved events that still exist in the event data. Checking the IDs against the `events` array helps prevent references to non-existing events from appearing in the saved list.

I also used `try...catch` to handle invalid or corrupted data. For example, if the stored information is not valid JSON, `JSON.parse()` can throw an error. The `catch` block handles that error and resets `savedEvents` to an empty array instead of allowing the application to stop working.

#### Step 4: Saving an Event

I added a Save Event button to each event card inside the `renderEvents(list)` function.

```javascript
<button class="save-btn" onclick="saveEvent(${ev.id})">
  Save Event
</button>
```

Each button calls the `saveEvent()` function and passes the unique ID of its event.

I created the following function:

```javascript
function saveEvent(id) {
  if (savedEvents.includes(id)) {
    alert('This event is already saved.');
    return;
  }

  savedEvents.push(id);
  localStorage.setItem('savedEvents', JSON.stringify(savedEvents));
  renderSavedEvents();
  alert('Event saved successfully!');
}
```

**How this code works:**

1. The function receives the event ID through the `id` parameter.
2. `savedEvents.includes(id)` checks whether the event is already in the saved array.
3. If the event is already saved, an alert message is displayed and `return` stops the function.
4. If the event is not already saved, `push(id)` adds its ID to the array.
5. `JSON.stringify(savedEvents)` converts the array into a JSON string.
6. `localStorage.setItem()` stores the updated information in the browser.
7. `renderSavedEvents()` refreshes the saved events section immediately.
8. An alert confirms that the event was saved successfully.

**Why I used this approach:**

I used `includes()` to prevent the same event from being saved more than once.

I used `JSON.stringify()` because `localStorage` stores information as strings, not JavaScript arrays. Converting the array into a JSON string allows me to retrieve it later using `JSON.parse()`.

I also called `renderSavedEvents()` after saving so users can immediately see the event in their saved list without refreshing the page.

#### Step 5: Displaying Saved Events

I created a separate function called `renderSavedEvents()` to display saved events in the "My Saved Events" section.

```javascript
function renderSavedEvents() {
  var container = document.getElementById('saved-events');
  container.innerHTML = '';

  if (savedEvents.length === 0) {
    container.innerHTML = "<p>You haven't saved any events yet.</p>";
    return;
  }

  for (var i = 0; i < savedEvents.length; i++) {
    for (var j = 0; j < events.length; j++) {
      if (savedEvents[i] === events[j].id) {
        var ev = events[j];

        container.innerHTML += `
          <div class="card">
            <h3>${ev.title}</h3>
            <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
            <p class="event-desc">${ev.description}</p>
            <button class="remove-btn" onclick="removeSavedEvent(${ev.id})">Remove</button>
          </div>
        `;
      }
    }
  }
}
```

**How this code works:**

- `getElementById('saved-events')` selects the HTML container for saved events.
- `innerHTML = ''` clears the previous content before displaying the updated list.
- `savedEvents.length === 0` checks whether the user has saved any events.
- If the array is empty, the application displays a helpful message.
- The outer `for` loop goes through the saved event IDs.
- The inner `for` loop searches for each matching event in the main `events` array.
- When a match is found, `var ev = events[j]` stores the complete event object in a variable.
- Template literals display the event title, date, location, category, and description.
- Each saved event also has a Remove button.

**Why I used this approach:**

I created a separate function for displaying saved events so I can refresh this section whenever a user saves or removes an event.

I also reused the existing event information instead of storing the full event details a second time.

#### Step 6: Removing a Saved Event

I added a Remove button to each saved event card. When a user clicks this button, it calls `removeSavedEvent()` and passes the event ID.

```javascript
<button class="remove-btn" onclick="removeSavedEvent(${ev.id})">
  Remove
</button>
```

I created the following function:

```javascript
function removeSavedEvent(id) {
  savedEvents = savedEvents.filter(function (eventId) {
    return eventId !== id;
  });

  localStorage.setItem('savedEvents', JSON.stringify(savedEvents));
  renderSavedEvents();
}
```

**How this code works:**

1. The function receives the ID of the event that the user wants to remove.
2. `filter()` checks every ID in the `savedEvents` array.
3. `eventId !== id` keeps the IDs that are different from the selected event ID.
4. The selected event ID is removed from the new array.
5. The updated array is assigned back to `savedEvents`.
6. `localStorage.setItem()` saves the updated array in the browser.
7. `renderSavedEvents()` refreshes the saved events section.

**Why I used this approach:**

I used `filter()` because it creates a new array containing only the items that meet a condition.

This makes it easy to remove one event without changing the original array manually.

I also update `localStorage` after removing an event. This is important because otherwise, the removed event could appear again after the page is refreshed.

### Who It Helps and Why

This feature helps community centre members and visitors who find interesting events but are not ready to register immediately.

Instead of searching for the same event again, they can save it and easily find it later.

It also makes the website more convenient because visitors can manage their own list of interesting events without registering for them.

### User Actions

- Visitors can save events from their event cards.
- Saved events appear in the "My Saved Events" section.
- Visitors can remove events from their saved list.
- The saved list updates immediately after saving or removing an event.
- Visitors can refresh the page or close the browser and return later without losing their saved events.
- The application prevents visitors from saving the same event more than once.

### Edge Cases and Error Handling

**1. Empty Saved List**

When a visitor has not saved any events, the application displays:

```javascript
if (savedEvents.length === 0) {
  container.innerHTML = "<p>You haven't saved any events yet.</p>";
  return;
}
```

This prevents the saved events section from appearing empty without an explanation.

**2. Invalid or Corrupted Saved Data**

The `try...catch` statement in `loadSavedEvents()` handles errors when reading saved data.

For example, if the stored information is not valid JSON, `JSON.parse()` may fail. The application catches the error and resets the saved events array.

**3. Non-Existing Event IDs**

During `loadSavedEvents()`, each stored ID is compared with the IDs in the current `events` array.

If an ID does not match an existing event, it is not added to `savedEvents`. This prevents non-existing events from being displayed.

**4. Duplicate Saved Events**

The `includes()` method checks whether an event has already been saved.

If the same event is saved again, the application displays a message and does not add another copy.

**5. Event Data Loading Failure**

The `loadEvents()` function checks the response from the JSON request and uses `.catch()` to handle failed requests.

If event data cannot be loaded, the application displays an error message instead of silently failing.

**6. Loading State**

The saved events are loaded after the main event data has been received. The current implementation does not display a separate loading message for the saved events section. This keeps the feature simple because the saved IDs are retrieved synchronously from `localStorage`.


