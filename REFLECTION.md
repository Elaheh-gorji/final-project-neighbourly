## 1. What was the most difficult bug you encountered, and how did you solve it?

One of the most challenging parts of this project was making the website responsive, especially the event cards and the RSVP form.

At first, the website looked fine on a desktop screen, but when I tested it on smaller screens, some elements did not fit properly. For example, the event cards had fixed widths and heights, and the RSVP form fields were too wide for mobile screens. The navigation menu also needed to be adjusted for smaller screens.

To investigate these problems, I used Chrome DevTools and tested the website at different screen sizes. I also inspected the CSS rules to find elements with fixed dimensions.

I fixed these issues by using more flexible CSS properties. For example, I used CSS Grid to display two event cards per row on desktop screens and one card per row on smaller screens. I also adjusted the form fields to use the available width instead of a fixed width. Finally, I changed the navigation menu so that its items appear vertically on smaller screens.

Another challenging issue was loading event data from the JSON file. The website used `fetch()` to load the events, but it did not properly handle failed requests.

I investigated this issue using the Network and Console tabs in Chrome DevTools. I added error handling using `.catch()` and displayed an error message if the events could not be loaded.

After making these changes, I tested the website at different screen sizes and checked how it handled loading errors.

These challenges helped me improve my CSS skills, understand responsive design better, and learn the importance of error handling in JavaScript.


## 2. Did you use AI? What prompts did you give it, and why did you use or change the generated code?

Yes, I used ChatGPT during this project whenever I faced a problem or needed help understanding something.

For example, I asked questions like: "Why is this part of my website not working?" or "How can I fix this problem?"

ChatGPT helped me understand the problems and suggested possible solutions. I reviewed the suggestions, made changes when needed, and tested the code before using it.


## 3. What is one part of your code you still feel shaky about, and how would you improve it with more time?

One area I still need to improve is event handling in JavaScript.

I understand how to use event listeners, but I sometimes find it difficult to understand how events work, especially the difference between `event.target` and `event.currentTarget`.

With more time, I would practise using event listeners in different situations and build small examples to understand how events are triggered and handled.

This would help me write more reliable JavaScript code and handle user interactions with more confidence.
