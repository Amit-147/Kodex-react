import React, { useState } from 'react'
import Header from './components/Header'
import PostForm from './components/PostForm'
import PostList from './components/PostList'

function App() {
  const [posts, setPosts] = useState([
    { id: 1, title: 'Start a new journey', content: 'Thinking about a new start. where peace is the destination rather than the chaos.' },
    { id: 2, title: 'Aaj ka suvichar.', content: 'Jo kaam koi bhi kar skta h use hum kyu kare, or jo koi nhi kar skta use karke hume kya milega...' },
  ]);
  const [editingPost, setEditingPost] = useState(null);

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
    };
    setPosts([newPost, ...posts]);
  };

  const updatePost = (updatedPost) => {
    setPosts(posts.map((post) => (post.id === updatedPost.id ? updatedPost : post)));
    setEditingPost(null);
  };

  const deletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter((post) => post.id !== id));
      if (editingPost?.id === id) setEditingPost(null);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 flex flex-col items-center">
      <Header />

      <main className="w-full max-w-7xl px-6 py-12 md:py-16">
        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Form Section */}
          <div className="lg:col-span-2 w-full sticky top-28">
            <PostForm
              onSubmit={editingPost ? updatePost : addPost}
              initialData={editingPost}
              onCancel={editingPost ? () => setEditingPost(null) : null}
            />

            <div className="mt-8 px-4 py-6 bg-slate-900/50 rounded-3xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-4">Your Dashboard</p>
              <div className="flex gap-10">
                <div>
                  <span className="block text-2xl font-black text-white">{posts.length}</span>
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">Total Posts</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">0</span>
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">Engagements</span>
                </div>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-3 w-full">
            <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
              <h2 className="text-xl font-black text-white tracking-widest uppercase">The Feed</h2>
              <span className="text-xs font-bold text-slate-500 bg-slate-900 px-3 py-1 rounded-full uppercase tracking-tighter">
                Live Updates
              </span>
            </div>

            <PostList
              posts={posts}
              onEdit={setEditingPost}
              onDelete={deletePost}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-white/5 text-center mt-20">
        <p className="text-[10px] text-slate-600 font-black tracking-[0.3em] uppercase">Postly • Two-Column Centered</p>
      </footer>
    </div>
  )
}

export default App
