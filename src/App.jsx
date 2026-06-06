import { BrowserRouter, Route, Routes } from "react-router-dom";

import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Network from "./Pages/Network";
import Body from "./Pages/Home";
import MainFeed from "./Pages/MainFeed";
import Profile from "./Pages/Profile";
import ProfileComponent from "./Pages/Profile";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route index element={<MainFeed />}></Route>
            <Route path="/network" element={<Network />}></Route>
            <Route path="/profile" element={<ProfileComponent />}></Route>
          </Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
