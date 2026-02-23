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
    <div className="app">
      <div className="header">
        <h1>Todo<span>Board</span></h1>
        <p>Showing {paginated.length} of {filtered.length} todos — Page {page} of {totalPages}</p>
      </div>

      {/* Search box functionality */}
      <input
      className="search-box"
    type="text"
    placeholder="Search by title, ID, user ID..."
    value={search}
    onChange={e => { 
      setSearch(e.target.value);
      setPage(1);
    }}
  />

     <div className="table-wrapper">
        <div className="table-info">
          <strong>{filtered.length}</strong> results found
        </div>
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
        <button className="btn btn-view"
         onClick={() => setModal(todo)}>
          View
        </button>
      </td>
            </tr>
          )))}
        </tbody>
      </table>
      </div>

       <div className="pagination">
      <div>
        {/* previous page button */}
        <button className="page-btn page-btn-wide"
        // update state of page variable to shift to next page
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        {/* buttons for page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
          <button className="page-btn page-btn-wide"
            key={n}
            onClick={() => setPage(n)}
            style={{ fontWeight: page === n ? 'bold' : 'normal' }}
          >
            {n}
          </button>
        ))}

        {/* next page button */}
        <button className="page-btn page-btn-wide"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
        </div>
        </div>

        {/* Modal : the view popup button */}
      {modal !== null && (
        <div
          className="modal-overlay"
          onClick={() => setModal(null)}
        >
          <div
            className="modal-box"
            onClick={e => e.stopPropagation()}
          >
            <h2>Todo Details</h2>

            <div className="modal-row">
              <span className="modal-label">ID</span>
              <span className="modal-value">#{modal.id}</span>
            </div>
            <div className="modal-row">
              <span className="modal-label">User ID</span>
              <span className="modal-value">User {modal.userId}</span>
            </div>
            <div className="modal-row">
              <span className="modal-label">Title</span>
              <span className="modal-value">{modal.title}</span>
            </div>
            <div className="modal-row">
              <span className="modal-label">Status</span>
              <span className="modal-value">
                <span className={`badge ${modal.completed ? 'badge-done' : 'badge-pending'}`}>
                  {modal.completed ? 'Done' : 'Pending'}
                </span>
              </span>
            </div>

            <button
              className="modal-close"
              onClick={() => setModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;