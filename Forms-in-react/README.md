#Form in React

=> The standard way with Forms is to use `Controlled Components`. so we make React state to be the "single source truth".

=> In HTML, from element such as <input>, <textarea>, and <select> typiclly maintain their own state and update it based on user input. In react, mutable state is typically kept in the state property of components, and only updated with setState().

=> we can combine the two by making the react state be the "single source truth".Then the react component that renders a form also control what happens in that form on subsequent user input. An input from element whose value is controlled by react in this way is called a "controlled component".

#Form Labels in React

In Html wile create a label we use for used to link the label text with a specific form input (for is not the same as id, but it points to an id). but in react we use htmlfor in it.

```
in js
<input type="text" id="email">
<label for="email">Email Address</label>

in jsx
function App() {
  return (
    <div>
      <label htmlFor="username">Username:</label>
      <input type="text" id="username" />
    </div>
  );
}
```

#Handling multiple Inputs

=> we create a common handleInputChange() for all element

- event.target.name => change filed
- event.target.value => change field

[ variable ] => computed property name

#useEffect()

=> The Effect Hook lets you perform side effects in function components
=> Data fetching, setting up a subscription, and manually changing the DOM in React components are all examples of side effect.
=> useEffect(function, dependency)
=> useCase Api-calls -Asynchronous Operation
