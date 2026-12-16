##  What was the most difficult bug you encountered, and how did you solve it?

One of the most difficult issues I encountered was missing error handling when loading event data from the JSON file.

The website used `fetch()` to load events, but it did not properly handle failed requests. If the request failed, users would not receive a clear error message.

I investigated the problem using the browser's Developer Tools and checked the Network and Console tabs. I then added error handling using `.catch()` to handle failed requests and display an appropriate error message to users.

After making the change, I tested the website to make sure it handled the error properly.

This experience helped me understand why error handling is important when working with external data sources.
##  What is one part of your code you still feel shaky about, and how would you improve it with more time?

One area I still need to improve is event handling in JavaScript.

I understand how to use event listeners, but I sometimes find it difficult to understand how events work, especially the difference between `event.target` and `event.currentTarget`.

With more time, I would practise using event listeners in different situations and build small examples to understand how events are triggered and handled.

This would help me write more reliable JavaScript code and handle user interactions with more confidence.
