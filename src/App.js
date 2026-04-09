import "./App.css";
import {
  useToDoListQuery,
  useToDoItemQuery,
  useAddToDoItemMutation,
} from "./services/api";

function App() {
  const { data, isLoading, error, isFetching, isSuccess, refetch } =
    useToDoListQuery();
  const [addToDoItem] = useAddToDoItemMutation();
  const handleAddPost = async () => {
    const newPost = {
      userId: 7,
      title: "New Item Added",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
    };

    await addToDoItem(newPost);
    refetch();
  };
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
              <li key={item.id}>
                <span>{item.title}</span>
                <ToDoDetails id={item.id} />
              </li>
            </>
          ))}
        </ul>
      )}
      <button onClick={handleAddPost}>Add Post</button>
    </div>
  );
}

export const ToDoDetails = ({ id }) => {
  const { data, isSuccess } = useToDoItemQuery(id);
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
