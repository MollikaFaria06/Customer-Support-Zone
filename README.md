

### ✅ Readme: 
Create a README file to answer the following question-

 - What is JSX, and why is it used?
 - What is the difference between State and Props?
 - What is the useState hook, and how does it work?
 - How can you share state between components in React?
 - How is event handling done in React?

---


- What is JSX, and why is it used?

--> JSX stands for JavaScript XML. It’s a syntax extension for JavaScript used primarily in React to describe what the UI  should look like. Essentially, it allows you to write HTML-like code inside JavaScript.

Used for:
1. Declarative UI
2. Easier Component Composition
3. Integration of Logic and UI
4. JSX allows React to optimize UI updates efficiently through the virtual DOM.



 - What is the difference between State and Props?

 -->  Props are like function arguments; they’re passed down and cannot be changed by the receiving component.State is like a component’s memory; it can change based on user actions, API responses, timers, etc.Changing state triggers a re-render, updating the UI.Props can also be used to pass functions so a child can update the parent’s state indirectly.
 Lastly ,
Props = ingredients a parent gives to a child
State = ingredients the child manages and can change internally



 - What is the useState hook, and how does it work?

 --> useState is a React Hook that allows functional components to have state.

Before hooks, only class components could have state. Now with useState, functional components can remember data and update the UI when it changes.

uses: 
You import useState from React.
You declare a state variable and a function to update it.
When you call the update function, React re-renders the component with the new state.
Syntax: const [stateVariable, setStateFunction] = useState(initialValue);



 - How can you share state between components in React?

 --> 
 Using Lifting State Up:

If two components need to share the same state, move the state to their nearest common parent.

The parent manages the state and passes it down as props to the children.

Children can communicate changes upward via callback functions.



 - How is event handling done in React?

 --> 
 1. React handles events very similarly to HTML, but with some key differences:


CamelCase is used for event names instead of lowercase.

HTML: <button onClick="handleClick()">Click</button>
React: <button onClick={handleClick}>Click</button>

You pass a function instead of a string of code.

React uses synthetic events

2. Passing Arguments to Event Handlers

Use an arrow function to pass parameters.

function Button({ id }) {
  const handleClick = (id) => {
    console.log("Button ID:", id);
  };

  return <button onClick={() => handleClick(id)}>Click Me</button>;}
  

