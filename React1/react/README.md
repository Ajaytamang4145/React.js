# React.js

=> Js Library for creating UI.
=> Make with function named Component.

\*JSX (JavaScript Extension syntax)

=> It let's use HTML directly inside JS.

|JSX| -> |Babel| -> |JS|

Babel converts JSX file inti JS (internally).

- Set up local environment

Create-React-App (OLD) v/s Vite (new)

=> Vite is Quicker than Create-React-App, Show we use Vite.

Steps:

1. npm create vite@latest
2. cd folderName
3. npm install
4. npm run dev //To start server

- Understanding Our App

=> main.jsx take main component from App.js and main.js add app component to the root which finally shows in html.
=> Mostly changes only occu rs in App.jsx.

# Our 1st Component

=> Component is a reusable & independent pice of code.

- Creating a component

        function Title () {
            return(
                <h1>Hello world!</h1>
            );
        }

        function App () {
            return <Title/>;
        }

        export default App;

Note: If we try to add another heading or btn tag then it shows error in the function because JSX expression must have one parent element.

- Rendering a component (calling function)

        <Title></Title>
        or,
        <Title/>

If we need to display more Title then

        function Title () {
            return(
                <h1>I am a title</h1>
            );
        }

        function Description () {
            return(
                <h1>I am a description</h1>
            );
        }

        function App () {
            return (
                <div>
                    <Title/>
                    <Description/>
                    <Title/>
                    <Description/>
                </div>
            );
        }

        export default App;

Note: Generally we don't write code like this we used to create th e component name as their jsx file. (eg: Title.jsx)

# Import - Exports

- Import

        import Title from "./Title.jsx"

- Exports

=> It can be done by 2 ways.

1.  Default Export

        export default Title;

2.  Named Exports

        export {Title};
        import {Title} from "./Title.jsx"

Note: In summary , named exports are useful when you want to export multiple values and import them with their specific names, while default exports are handy for exporting a single value and giving it a custom name when importing.
The choice between the two depends on the structure and requirement of your codebase.

# Writing Markup in jsx

1. Return a single root element

=> To return multiple elements from a component, wrap them with a single parent tag.

for eg: div

        function Title () {
            return (
                <div>
                    <h1>I am the title<h1>
                    <h2>I am the description</h2>
                </div>
            );
        }

2.  Close all the tags

        => JSX require tags to be explicitly. closed: self-closing tag like <img>
        must be <img/>, and wrapping tags like <li>oranges must be written as <li>Orange</li>

3.  Camel case most of the things!

=> JSX turns into JavaScript and attributes written in JSX become keys of JavaScript objects. In your own components, you will often want to read those at tributes into variables.But JavaScript has limitations on variable names. For example, their names can’t contain dashes or be reserved words like class.

        <img
        src="https://i.imgur.com/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo"
        />

- React Fragment

=> Fragment let you group a list of children without adding extra nodes to the DOM.

    <></> use rather than <div></div>

- JSX with curly Braces

=> Sometimes you will want to add a little javaScript logic or reference a dynamic property inside the markup. In this situation, you can use curly braces in your JSX to open a window to javaScript.

        function Title () {
            let name: "Ajay Tamang"
            return (
                <div>
                    <h1>2 * 2 = {2 * 2}<h1>
                    <h2>I am {name.toUpperCase()}</h2>
                </div>
            );
        }

# structuring Component

        In Product.jsx

        import "./Product.css";

        function Product() {
        return (
            <div className="Product">
            <h1>Title of Product</h1>
            <h3>Description of title</h3>
            </div>
        );
        }

        export default Product;

        In ProductTab.jsx

        import Product from "./Product.jsx";

        function ProductTab() {
        return (
            <>
            <Product />
            <Product />
            <Product />
            </>
        );
        }

        export default ProductTab;

        In App.jsx

        import "./App.css";
        import ProductTab from "./ProductTab.jsx";

        function App() {
        return (
            <>
            <ProductTab />
            </>
        );
        }

        export default App;

        //Style component

        product.css

        .Product{
            border: 1px solid white;
            border-radius: 20px;
            margin-bottom: 10px;
            padding: 0 15px 0 15px;
        }
        -> import "./Product.css"

# React Props

=> Props are the information that you pass to a JSX tag.

<Product title="Phone" price="30,000">
        <Product title="laptop" price="70,000">
        <Product title="pen" price={20} >

        function Product({title, price}) {
            return(
                <div>
                    <h3>{title}</h3>
                    <h5>Price: {price}</h5>
                </div>
            );
        }

- Passing Arrays to Props

        Array: features= {["fast", "reliable"]};
        obj: features= {{a:"fast", b:"reliable"}};

Eg:

        function ProductTab() {
            let options = ["hi-tech", "durable", "fast"];
            lwt option2 = {a:"hi-tech", b:"durable", c:"fast"};
            return(
                <>
                    <Product title="phone" price= {30000} features={options} features2= {option2}>
                </Product>
            );
        }

        function Product({title, price, features, features2}) {
        return(
            <div>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                <p>{features}</p>
                <p>{features2.a}</p>
            </div>
            );
        }

But most of case we use:

                    <Product title="phone" price= {30000} features={["hi-tech", "durable", "fast"]} features2= {{a:"hi-tech", b:"durable", c:"fast"}}>

# Rendering Array

By two methods

1.  values x of elements

        function ProductTab() {
            let options = [<li>"hi-tech"</li>, <li>"durable"<li>, <li>"fast"</li>];
            return(
                <>
                    <Product title="phone" price= {30000} features={options} >
                </Product>
            );
        }

        function Product({title, price, features}) {
        return(
            <div>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                <p>{features}</p>
            </div>
            );
        }

2.  By using map

        function ProductTab() {
            let options = ["hi-tech", "durable", "fast"];
            return(
                <>
                    <Product title="phone" price= {30000} features={options} >
                </Product>
            );
        }

        function Product({title, price, features}) {
            const list = features.map((feature) => {
                <li>{feature}</li>
            })
            return(
            <div>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                <p>{list}</p>
            </div>
            );
        }

        Generally:

        <p>features.map((feature) => <li>{feature}</li>)</p>

# conditionals

=> Adding elements on the basis of some condition.

1. Ternary Operator

eg:

        function Product({title, price}) {
            return(
            <div>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                {price > 30000 ? <p>Discount of 5%</p> : null }
            </div>
            );
        }

2. Bitwise Operator

eg:

        function Product({title, price}) {
            return(
            <div>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                {price > 30000 && <p>Discount of 5%</p>}
            </div>
            );
        }

- Dynamic Component Styling

=> Based on some condition

eg:

        function Product({title, price}) {
            let styles = {backgroundColor: price > 3000 ? "pink" : ""};
            return(
            <div style={styles}>
                <h3>{title}</h3>
                <h5>Price: {price}</h5>
                {price > 30000 ? <p>Discount of 5%</p> : null }
            </div>
            );
        }

# Events in React

- Handling Click Event

        function printHello() {
        console.log("Hello!")
        }

        function printBye() {
        console.log("Bye!")
        }
        function doubleClick(){
        console.log("Double Clicked")
        }

        export default function Button() {
        return (
            <div>
            <button onClick={printHello}>Click me</button>
            <p onClick={printBye}>Click to print bye</p>
            <button onDoubleClick={doubleClick}>Double click me</button>
            </div>
        );
        }

- Handling Non-click Events

        function handleHover(){
        console.log("hover");
        }

        export default function Button() {
        return (
            <div>
            <p onMouseOver={handleHover}>Hover me</p>
            </div>
        );
        }

- Event Object

=> We can access the event object in handler.

        function handelFormSubmit(event) {
            event.preventDefault();
            console.log("Form is submitted");
        }

        export default function Form() {
            return(
                <form onSubmit={handelFormSubmit}>
                    <input placeholder="Write something"/>
                    <button>Submit</button>
                </form>
            )
        }

Note: If we don't use event.PreventDefault() then the submitted form will display for a mili second and then dissaper because of inbuilt feature / default feature.
