# Etch-A-Sketch

A browser-based sketchpad inspired by the classic Etch-A-Sketch toy. Draw by hovering your mouse over the grid squares, with each pass darkening the square progressively until it turns fully black.

Built as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum.

## Live Demo

[https://malvin149.github.io/etch-a-sketch/](https://malvin149.github.io/etch-a-sketch/)

## Features

- 16x16 grid generated on page load using JavaScript DOM manipulation
- Progressive darkening effect — each hover darkens a square by 10%, reaching fully black after 10 interactions
- Customizable grid size — enter any size from 1 to 100 via the New Grid button
- Grid dynamically resizes squares to always fit the same container space
- Input validation — handles invalid input, letters, negative numbers, and cancellation

## Technologies Used

- HTML5
- CSS3 with Flexbox
- JavaScript (ES6+)

## How to Use

1. Move your mouse over the grid to draw
2. Click **New Grid** to enter a new grid size between 1 and 100
3. The existing grid clears and a new one is generated instantly