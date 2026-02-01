import { Component } from 'react';

// Define props for controlled component
interface CounterProps {
    count: number;
    onIncrement: () => void;
}

// No state needed for controlled component
interface CounterState { }

// Pass the Props and State interfaces as generics to the Component class.
class Counter extends Component<CounterProps, CounterState> {
    render() {
        return (
            <div>
                <p>Count: {this.props.count}</p>
                <button onClick={this.props.onIncrement}>Increment</button>
            </div>
        );
    }
}

export default Counter;
