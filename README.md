# DOMosaur

### 🔗 Live site: **[rickrieger.github.io/domosaur](https://rickrieger.github.io/domosaur/)**

My first **event listener** exercise at the **Code Immersives** bootcamp in New York City (**March 2021**), the day after [This Might Be A DOMb Idea](https://github.com/RickRieger/this-might-be-a-domb-idea). It was forked from the instructor's repo. The page is a set of dinosaur pictures, and [`main.js`](main.js) makes them react to clicks and hovers. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

**Try it:**

- Click the extra-large dinosaur name (Coahuilaceratops) in the first paragraph.
- Click the triceratops.
- Click the feathered dinosaur.
- Press **Switch Background Color** a few times.
- Hover over the first picture in the row.

## What it practices

The last exercise changed the page once, as it loaded. This one changes it **when the user does something**. An **event listener** is a function the browser keeps and runs every time a given event happens on an element:

```js
const triceratops = document.querySelector('#triceratops');   // 1. find the element

function addRedBorder() {                                       // 2. write what should happen
  triceratops.style.border = '3px solid red';
}

triceratops.addEventListener('click', addRedBorder);            // 3. run it on every click
```

Note that step 3 passes `addRedBorder` **without parentheses**. That hands the function to the browser to call later. `addRedBorder()` would call it right away, once, and pass along its result (`undefined`) instead.

| Challenge | Event | What happens |
| --- | --- | --- |
| Warmups 1–4 | (none, runs on load) | span 40px, paragraph green, second dinosaur hidden, first dinosaur 324px wide |
| 1. The `mess-with-me` span | `click` | text turns orange |
| 2. The first dinosaur | `click` | red border |
| 3. The feathered dinosaur | `click` | 50% transparent |
| 4. The button | `click` | the row's background switches between red and white |
| 5. The `biggify` dinosaur | `mouseover` / `mouseout` | grows to 200px wide, then back to its original size |

A few things to notice:

- **`display: none` vs `visibility: hidden`.** Warmup 3 asks for the hidden picture's space to close up. `display: none` removes the element from the layout; `visibility: hidden` only makes it invisible and leaves a gap.
- **Reading `style` only sees what JavaScript set.** The toggle checks `row.style.backgroundColor`. Before the first click it's an empty string `''`, even though the page looks white, because `element.style` only holds **inline** styles, not the browser default or `style.css`. So the first click always takes the "not red yet" branch.
- **Clearing an inline style gives control back to CSS.** Setting `biggify.style.width = ''` removes the 200px, so `style.css`'s `img { width: 162px; }` applies again. No need to remember the original number.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-01

My commits were "done" and then "update" 22 minutes later, which changed the shrink size from `150px` to `162px` to match the CSS. The warmups, the orange span, the hover and both stretch goals worked. Two challenges were missing, though, and the button broke one of the guidelines.

**1. Added the two missing challenges**

*Why:* challenge 2 (red border when the first dinosaur is clicked) and challenge 3 (the feathered dinosaur becomes 50% transparent when clicked) were never written, so clicking those pictures did nothing. **These two listeners were written in 2026**, and they're labeled that way in the code.

```js
function addRedBorder() {
  triceratops.style.border = '3px solid red';
}
triceratops.addEventListener('click', addRedBorder);

function makeHalfTransparent() {
  feathers.style.opacity = '0.5';
}
feathers.addEventListener('click', makeHalfTransparent);
```

**2. The color button used an anonymous function and never went back to white**

*Why:* the guidelines say every listener must be a **named** function ("No anonymous functions for now"), but the button's listener was written inline. Stretch goal 1 also asks to switch "back and forth from white" to the chosen color. Mine switched between red and black, so the row never returned to white.

Before:

```js
button.addEventListener('click', function() {

    const color = document.querySelector('#row');
    if(color.style.backgroundColor === 'red'){
        color.style.backgroundColor = 'black'
    }
    else{
        color.style.backgroundColor = 'red'
    }    
});
```

After:

```js
function toggleRowColor() {
  if (row.style.backgroundColor === 'red') {
    row.style.backgroundColor = 'white';
  } else {
    row.style.backgroundColor = 'red';
  }
}
toggleButton.addEventListener('click', toggleRowColor);
```

**3. Tidied `main.js`**

*Why:* every function looked its element up again with `document.querySelector`. Now each element is found once at the top and given a name, the code is grouped by challenge with a comment for each, and the functions have clearer names (`growDino` / `shrinkDino` instead of `changeDinoWidth` / `changeDinoWidth2`).

Two small changes in behavior:

- **`span.mess-with-me` instead of `.mess-with-me`.** The span and the paragraph share the class. The old selector found the span only because it comes first in the page; now it says which one it means.
- **Shrinking clears the width instead of hard-coding it.** My "update" commit had to change `150px` to `162px` to match the CSS. Setting the width to `''` lets `style.css` decide, so the two can't drift apart again.

Before:

```js
document.querySelector('#biggify').addEventListener("mouseout", changeDinoWidth2);
function changeDinoWidth2(){
    document.querySelector('#biggify').style.width = '162px';
}
```

After:

```js
function shrinkDino() {
  biggify.style.width = '';
}
biggify.addEventListener('mouseout', shrinkDino);
```

**4. Made the pictures smaller and added alt text**

*Why:* the six pictures were up to 1920 pixels wide (**2.6 MB** in total) but are shown at 162 to 324 pixels. Resizing them to 800 pixels wide keeps them sharp and brings the total to about **417 KB**. The hidden picture is still downloaded, so it was resized too. None of them had **alt text** (a description for screen readers), so I added it in `index.html`. The exercise's own changes all stay in `main.js`, as the guidelines ask.

**5. Published it and added this README**

*Why:* the repo had no live site. It's now on GitHub Pages (link at the top). I checked in a browser that every challenge works, all six pictures load, and there's no sideways scrolling at phone width (360px).

---

## Original assignment (from the instructor)

### DOMosaur

### Introduction

We'll be writing code that will turn [this page with no JavaScript](https://domosaur.surge.sh) into [this page with lots of interactivity](https://domosaur-solution.surge.sh).

### Guidelines

* You will be working with JavaScript ONLY for this project. You can (and should) refer to the CSS and HTML files, but you will do all of your work in `main.js`.
* You must put all functions in variables and pass them into `addEventListener`. No anonymous functions for now. They should all have names! See the example below, and stick to that format.


### An Example For Reference

What are the steps needed for this?

1. Query the item we want to put a listener on.

` const heading = document.querySelector('h1');`

Remember that any CSS selector will work, not just tag names!

2. Write the listener function that will run when that element is interacted with.

```javascript
function makeBold() {
  heading.style.fontWeight = 600;
}
```

Nothing wrong with hardcoding in what element we affect! (For now.)

3. Tell the browser that when the user clicks that element, we run that function.

`heading.addEventListener('click', makeBold);`

Note that sometimes we might want to run `makeBold` when something OTHER than `heading` is interacted with! That way we can allow interactivity with one element to affect another.

### And Now, Some Warmup Challenges

No need for event listeners for this one. Just flex those querySelectors muscles!

1. Change the span with the class `mess-with-me` to have a font size of 40px.

2. Change the paragraph with the class `mess-with-me` to have a background color of green.

3. Hide the second dinosaur's image so that it's no longer visible, and so that the area below it moves up to take the space. If you're not sure of how to do this, look up the CSS rule for that!

4. Change the first dinosaur image so that the image's dimensions are 324 pixels wide.

### Event Listener Challenges

1. Add an event listener to the span with the class `mess-with-me` so that when it is clicked, the font color changes to orange.

2. Add an event listener to the first dinosaur so that when they are clicked, they receive a red border.

3. Add an event listener to the feathered dinosaur, so that when they are clicked, they become 50% transparent.

4. Add an event listener to the "Switch Background Color" button so that when it is clicked, we switch the background color of the row of dinosaurs to a color of your choice.

5. Add an event listener to the dinosaur with the id `biggify` that, when HOVERED, grows the image to 200 pixels wide. Note that this is a different event, and you'll likely need to do some research on what different string you'll need to pass. It's not gonna be `click`!


### Stretch Goals

1. Make it so that when you click the "Switch Background Color" button, you switch it back and forth from white to whatever color you chose. This doesn't require another event listener, but, rather, a rewrite of the function you made into your event listener. **Hint:** when you haven't explicitly set the background color **through JavaScript** yet, its value will always be an empty string, no matter what you've set it to in other sources (like the browser's default white background, or through your own CSS file).

2. Add a new event listener so that when the `biggify` dinosaur is no longer hovered, they change back to their original size.  **Hint:** same as the above one, but for its width! **Hint 2:** You'll have to use a different kind of event than you did before, but... it's a related event with a similar name.
