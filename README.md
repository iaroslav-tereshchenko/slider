# Image Slider

An infinite image slider with previous / next buttons. A learning project.

🔗 Live demo: https://iaroslav-tereshchenko.github.io/slider/

## Features

- Smooth sliding animation between images
- Infinite loop: after the last image comes the first one, and the other way around
- Slides are generated from a list of image URLs
- Position is recalculated when the window is resized

## Tech stack

HTML, CSS, vanilla JavaScript

## What I practiced

- Creating and inserting DOM elements (`createElement`, `appendChild`, `prepend`)
- Infinite carousel technique: cloning the first and last slides
- Animating with CSS `translate` and `transition` controlled from JS
- Seamless jump after the animation with the `transitionend` event
  (`{ once: true }` listeners)
- Disabling buttons during the loop jump to avoid glitches
- Handling the `resize` event

## Possible improvements

- Responsive width
- Dot indicators, autoplay, keyboard and swipe support
- Accessible labels for the buttons

![Slider demo](screenshots/preview.gif)
