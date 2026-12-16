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

The website will open in your browser.
# Custom Feature: Save Events

## Purpose

The Save Events feature allows visitors to save events they are interested in and view them later in a separate section called "My Saved Events".

## Who It Helps and Why

This feature helps community centre members and visitors who find interesting events but are not ready to register immediately. Instead of searching for the same event again, they can save it and easily find it later.

## How It Works

- Visitors can save an event from its event card.
- Saved events appear in the "My Saved Events" section.
- Visitors can remove events from their saved list.
- The website uses `localStorage` to remember saved events between visits, even after the browser is closed or the page is refreshed.

## Edge Cases

- **Loading:** Show a loading message while saved events are being prepared.
- **Empty:** Show a helpful message when no events have been saved.
- **Error:** Handle invalid or corrupted saved data.
- **Invalid input:** Prevent invalid or non-existing event IDs from being saved.
