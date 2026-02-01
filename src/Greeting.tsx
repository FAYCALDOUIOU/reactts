

// Define an interface for the props to ensure type safety.
// This interface validates that 'name' must be a string.
interface GreetingProps {
  name: string;
  count: number;
}

// Destructure the 'name' prop directly in the function signature.
// By annotating the destructured object with 'GreetingProps', TypeScript knows that 'name' is a string.
const Greeting = ({ name, count }: GreetingProps) => {
  return <div>Hello, {name}! You have clicked {count} times.</div>;
};

export default Greeting;
