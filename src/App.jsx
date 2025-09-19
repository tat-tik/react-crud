import "./App.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import PostList from './components/PostList';
import NewPost from './components/NewPost';
import Details from './components/Details';
import EditPost from './components/EditPost';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts/new" element={<NewPost />} />
        <Route path="/posts/:postId" element={<Details />} />
        <Route path="/posts/:postId/edit" element={<EditPost />} />
      </Routes>
    </Router>
  );
}

export default App;