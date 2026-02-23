import { useState, useEffect } from 'react';

function App() {

  // variables or state setter for storing the API call data
  const [todos, setTodos] = useState([]);  //usestate([]) initialized with empty array       
  const [loading, setLoading] = useState(true);  // shows loader while fetching data ..loading
  //for search bar and initial state blank
  const [search, setSearch] = useState('');

  const [page, setPage] = useState(1); 

  // modal is a popup for view button that will popout and background will get a bit dim
  const [modal, setModal] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(data => {     // fetch makes asynchronous call so .then is when response is recieved then map data and parse
        setTodos(data);       // save data into state to update
         setLoading(false);    // hide loading spinner once data is loaded if successful
      })
      .catch(error => {
        console.log('Error fetching:', error);
        setLoading(false);
      });
  }, []); // empty array at end represents run once on app/component mount

  console.log("todos:", todos);
  console.log("loading:", loading);

  const filtered = todos.filter(todo => {
    return todo.title.toLowerCase().includes(search.toLowerCase());
  });

  const PAGE_SIZE = 20;
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) {
    return <p>Loading todos...</p>;
  }

  return (
    <div>
      <h1>Todo Dashboard</h1>
      <p>Total todos: {todos.length}</p>

      <input
    type="text"
    placeholder="Search by title, ID, user ID..."
    value={search}
    onChange={e => { 
      setSearch(e.target.value);
      setPage(1);
    }}
  />


      <table border="3">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Setting</th>
          </tr>
        </thead>

        <tbody>
          
          {/* {todos.map(todo => ( //Iterate through the response objecgt */}

          {/* Add a null check for seatrch filter later on  */}
          {paginated.length === 0 ? (      // 👈 changed from filtered
  <tr>
    <td colSpan="5">No todos found for "{search}"</td>
  </tr>
) : (
          //  {filtered.map(todo => (  // filter the result from the table for search resultz
           paginated.map(todo => ( 
            <tr key={todo.id}>
              <td>{todo.id}</td>
              <td>{todo.userId}</td>
              <td>{todo.title}</td>
              <td>{todo.completed ? 'Done' : 'Pending'}</td>
              <td>
        <button onClick={() => setModal(todo)}>
          View
        </button>
      </td>
            </tr>
          )))}
        </tbody>
      </table>
      <div>
        {/* previous page button */}
        <button
        // update state of page variable to shift to next page
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        {/* buttons for page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
          <button
            key={n}
            onClick={() => setPage(n)}
            style={{ fontWeight: page === n ? 'bold' : 'normal' }}
          >
            {n}
          </button>
        ))}

        {/* next page button */}
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
        </div>
        {/* Modal */}
      {modal !== null && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
        }}>
          <div style={{
            background: 'white',
            margin: '100px auto',
            padding: '30px',
            width: '400px',
            borderRadius: '8px',
          }}>
            <h2>Todo Details</h2>
            <p><strong>ID:</strong> {modal.id}</p>
            <p><strong>User ID:</strong> {modal.userId}</p>
            <p><strong>Title:</strong> {modal.title}</p>
            <p><strong>Status:</strong> {modal.completed ? 'Done' : 'Pending'}</p>

            <button onClick={() => setModal(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;