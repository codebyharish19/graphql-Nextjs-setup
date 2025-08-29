import { useMutation } from 'urql';
import { useState } from 'react';

const ADD_TODO_MUTATION = `
  mutation($text: String!) {
    addTodo(text: $text) {
      id
      text
      done
    }
  }
`;

function AddTodo() {
  const [text, setText] = useState(''); // Local state for the input field
  const [addTodoResult, addTodo] = useMutation(ADD_TODO_MUTATION); // Hook for mutation

  // Handle the form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission

    // Ensure text is not empty
    if (!text.trim()) return;

    // Execute the mutation
    const variables = { text }; // Pass the text as a variable
    await addTodo(variables);

    // Clear the input after adding the todo
    setText('');
  };

  return (
    <div className="w-full max-w-xs p-4 bg-white rounded shadow-md">
      <h3 className="text-xl font-bold mb-2">Add Todo</h3>
      
      <form onSubmit={handleSubmit}>
        <input
          className="w-full p-2 mb-4 border rounded"
          placeholder="Enter a new todo..."
          value={text}
          onChange={(e) => setText(e.target.value)} // Update state as user types
        />
        <button
          className="w-full p-2 bg-blue-500 text-white rounded"
          type="submit"
          disabled={addTodoResult.fetching} // Disable while loading
        >
          {addTodoResult.fetching ? 'Adding...' : 'Add Todo'}
        </button>
      </form>

      {addTodoResult.error && (
        <div className="mt-2 text-red-600">
          Error: {addTodoResult.error.message}
        </div>
      )}
    </div>
  );
}

export default AddTodo;
