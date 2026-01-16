React 61 – useEffect Basics ⚛️
🎯 Goal

Understand when and why useEffect runs and how it differs from rendering.

This exercise focuses on building a correct mental model, not UI or styling.

🧠 What You Learn

Why a component re-renders

What happens during render vs after render

Why setState is forbidden in render

Why useEffect is safe for side effects

How the dependency array ([], [count]) changes behavior

🧩 Core Concept

React follows this flow:

State change
   ↓
Render (calculate JSX)
   ↓
DOM update
   ↓
useEffect (side effects)

Render must be pure (no side effects)

useEffect runs after the DOM is updated

📁 Project Structure

App.js – component logic and useEffect

index.js – React entry point (createRoot)

styles.css – minimal styling

🔍 Behavior Explained
First load

Component renders with initial state

DOM is updated

useEffect runs

setState inside useEffect triggers one extra render

Button click

State changes (count)

Component re-renders

useEffect does NOT run when dependency array is []

🔑 Dependency Array Rules

[] → runs once after first render

[count] → runs after first render and whenever count changes

no array → runs after every render (rarely correct)

🚫 Common Mistake

Putting setState in render causes an infinite loop:

render → setState → render → setState → ...

useEffect avoids this by running after render is finished.

✅ Key Takeaway

Render is for UI calculation. useEffect is for actions.

Once this distinction is clear, useEffect becomes predictable and safe to use.



https://codesandbox.io/p/sandbox/p74f8f?file=%2Fsrc%2Fstyles.css%3A1%2C1-5%2C1
