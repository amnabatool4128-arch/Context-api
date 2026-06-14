
import Login from './Components/Login';
import Profile from './Components/Profile';
import UserContextProvider from './context/UserContextProvider';

function App() {
  return (
    <UserContextProvider>
      <div className="min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-center pt-10">React App</h1>

        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  );
}

export default App;
