# State in React

=> The state is a built-in react object that is used to contain data or information about the component. A component's state can change over time, whenever it changes, the component re-render.

- Hooks

  => Hooks are a new addition in react 16.8
  => They let you use state and other React features without writing a class.

1.  useState()

    => It's a react hook that let's you add a state variable to your component.

    const [state, setState] = useState(initialState);

    useState returns an array with exactly two values:

    i. The current state during the first render, it will match the initial state you have passed.

    ii. The set function that let's you update the state to a different value and trigger a re-render.

    eg: Creating a counter

        import { useState } from "react";

        export default function Counter() {
        let [count, setCount] = useState(0);
        console.log("component is rendered!");
        console.log(`count = ${count}`);
        let incCount = () => {
            setCount(count + 1);
            console.log(`inside incCount, count = ${count}`);
        };
        return (
            <div>
            <h1>Count: {count}</h1>
            <button onClick={incCount}>Increase Count</button>
            </div>
        );
        }

    eg: creating a like btn

        import { useState } from "react";

        export default function LikeButton() {
        let [isLiked, setIsLiked] = useState(false);
        let toggleLike = () => {
            setIsLiked(!isLiked);
        };
        let styles = { color: "red" };
        return (
            <div>
            <p onClick={toggleLike}>
                {isLiked ? (
                <i className="fa-solid fa-heart" style={styles}></i>
                ) : (
                <i className="fa-regular fa-heart"></i>
                )}
            </p>
            </div>
        );
        }

# Closure

=> It's a feature in js where an inner function has access to the outer enclosing function variable.

    function outer() {
        let b =10;
        function inner() {
            let a =20;
            console.log(a + b);
        }
        return inner;
    }

    let inner = outer();

    console.log(inner()); => 30

Note: In js, once a function completes it's execution any variable that were defined inside the function scope cease to exist.

# callback in Updater function

=> how to change state depends on the current value

suppose

        let incCount = () => {
            setCount(count + 1);
            setCount(count + 1);
            setCount(count + 1);
            setCount(count + 1);
        }

=> counter increase by only one / update only by one time because setCount is async method . we know that we use callback to async method. by 2 way we can use it:

        let incCount = () => {
            setCount((currCount) => {
                return CurrCount + 1;
            });
            setCount((currCount) => {
                return CurrCount + 1;
            });
        };

=> now the counter increase by 2.

        let incCount = () => {
            setCount(25);
        };

=> Always 25

# More about state

1.  The components is render / re-render if changes occurs in state.

    eg:

        let incCount = () => {
            setCount((currCount) => {
                return CurrCount + 1;
            });
            setCount((currCount) => {
                return CurrCount + 1;
            });
        };

    => This will re-render while changing counter.

    eg:

        let incCount = () => {
            setCount(25);
        };

    => This will re-render only 1 time.

2.  we can pass function in UseState

        function init() {
            return math.random();
            console.log("init was executed");
        }

        export default function counter () {
            let [counter, setCounter] = useState(init);
            console.log("component is rendered);

            let incCount = () => {
                    setCount((currCount) => {
                        return CurrCount + 1;
                    });
            };
        }

Note: while passing function it we pass useState(init()) then the method will call all the time when we update a state. It make problem so we pass it as a reference like useState(init).

# Object & State || Array & state

eg:

        import { useState } from "react";

        export default function LudoBoard() {
        let [moves, setMoves] = useState({ blue: 0, red: 0, green: 0, yellow: 0 });

        const updateBlue = () => {
            setMoves((prev) => ({ ...prev, blue: prev.blue + 1 }));
        };
        const updateYellow = () => {
            setMoves((prev) => ({ ...prev, yellow: prev.yellow + 1 }));
        };
        const updateGreen = () => {
            setMoves((prev) => ({ ...prev, green: prev.green + 1 }));
        };
        const updateRed = () => {
            setMoves((prev) => ({ ...prev, red: prev.red + 1 }));
        };
        return (
            <div>
            <p>Game Begins!</p>
            <div className="board">
                <p>Blue Moves = {moves.blue}</p>
                <button style={{ backgroundColor: "blue" }} onClick={updateBlue}>
                +1
                </button>
            </div>
            <div className="board">
                <p>Yellow Moves = {moves.yellow}</p>
                <button
                style={{ backgroundColor: "yellow", color: "black" }}
                onClick={updateYellow}
                >
                +1
                </button>
            </div>
            <div className="board">
                <p>Green Moves = {moves.green}</p>
                <button style={{ backgroundColor: "green" }} onClick={updateGreen}>
                +1
                </button>
            </div>
            <div className="board">
                <p>Red Moves = {moves.red}</p>
                <button style={{ backgroundColor: "red" }} onClick={updateRed}>
                +1
                </button>
            </div>
            </div>
        );
        }

Note: While updating the key of obj value the address / reference will not change.

suppose: obj {a:1, b:2} => update 2 to 5 (but the obj will not be change).

=> To detect update / change we need to copy all object to detect react the change / update occures and then re-render it. so we use spread operator which copy obj and give new address.

Also same in Array

        let [arr, setArr] = useState(["no moves"]);

        let updateBlue = () => {
            setArr([...arr, "blue moves"]);
        }
