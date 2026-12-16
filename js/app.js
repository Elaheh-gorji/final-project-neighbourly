// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';
console.log('newsletter key loaded', NEWSLETTER_API_KEY);

var events = [];
var rsvps = [];
var savedEvents = [];

function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      // Fixing issue #11. added if()
      if (!response.ok) {
        throw new Error('Failed to load events');
      }
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();
      // Add new feature
      loadSavedEvents();
      renderEvents(events);
      renderSavedEvents();
      fillEventSelect();
        console.log('events', events);
    })
      // Fixing issue #11. added catch()
    .catch(function (error) {
      console.error("Error loading events:", error);
      document.getElementById('events').textContent =
        'Sorry, events could not be loaded. Please try again later.';
    });
  }
  // Fixing issue #12
  function sortEvents() {
  events.sort(function (a, b) {
    // if (a.date > b.date) return 1;
    // return -1;
    return new Date(a.date) - new Date(b.date);
  });
}


// Add new feature
// Load saved event IDs from localStorage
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
// Save an event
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
// Remove a saved event
function removeSavedEvent(id) {
  savedEvents = savedEvents.filter(function (eventId) {
    return eventId !== id;
  });

  localStorage.setItem('savedEvents', JSON.stringify(savedEvents));
  renderSavedEvents();
}
// Display saved events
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

// Display all events
function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    // Fixing issue #13. changed = to ===
    // if (ev.spotsLeft = 0) {
    if (ev.spotsLeft === 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <button class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</button>
        <button class="save-btn" onclick="saveEvent(${ev.id})">Save Event</button>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
    // Fixing issue #15
    // if (events[i].title.includes(term)) 
    if (events[i].title.toLowerCase().includes(term.toLowerCase())) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.currentTarget.dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
// Fixing issue #18
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    });
}

// RSVP form
// Fixing issue #19
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;

  if (name == '') {
    alert('Please enter your name');
    return;
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title });
  // Fixing issue #20. changed rsvps to JSON.stringify(rsvps)
  // localStorage.setItem('rsvps', rsvps);
  localStorage.setItem('rsvps', JSON.stringify(rsvps));

  document.getElementById('success').innerHTML = 'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
