import "./App.css";
import { useToDoListQuery } from "./services/api";

function App() {
  const { data, isLoading, error, isFetching, isSuccess } = useToDoListQuery();

  return (
    <div className="App">
      <h1>RTK Query POC</h1>
      {isLoading && <h2>...Loading</h2>}
      {isFetching && <h2>...Fetching</h2>}
      {error && <h2>Something went wrong</h2>}
      {isSuccess && (
        <ul>
          {data.map((item, index) => (
            <>
              {index < 6 && (
                <li key={item.id}>
                  <span>{item.title}</span>
                  <ToDoDetails id={item.id} />
                </li>
              )}
            </>
          ))}
        </ul>
      )}
    </div>
  );
}

export const ToDoDetails = ({ id }) => {
  const { data, isSuccess } = useToDoListQuery(id);
  return (
    <div>
      {isSuccess && (
        <>
          <h2>{data.title}</h2>
          <p>{data.body}</p>
        </>
      )}
    </div>
  );
};

export default App;
