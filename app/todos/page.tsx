'use client'
import { useQuery } from 'urql';
import AddTodo from '../components/AddTodo';

// Define the Todo type
type Todo = {
    id: string;
    text: string;
    done: boolean;
};

// Define the GraphQL query
const TODOS_QUERY = `
  query {
    todos {
      id
      text
      done
    }
  }
`;

function Todo() {
    // Using urql's useQuery hook
    const [{ data, fetching, error }] = useQuery({ query: TODOS_QUERY });

    console.log("data", data);
    

    // Handle the loading and error states
    if (fetching) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    // If data is loaded, map over todos and display them
    return (
        <div className='bg-violet-300 w-screen h-screen text-black flex items-center justify-center flex-col md:flex-row md:gap-10'>
           
            <AddTodo />
            {data?.todos?.map((todo: Todo) => (
                <div key={todo.id} className="p-4 bg-white rounded shadow mb-4 w-full md:w-1/4">
                    <h3 className="font-bold">{todo.text}</h3>
                    <p>{todo.done ? "Completed" : "Pending"}</p>
                </div>
            ))}
        </div>
    );
}

export default Todo;
