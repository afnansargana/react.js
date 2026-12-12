import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  return (
    <main className="min-h-screen bg-amber-200 -900 px-4 py-10">

      <div className="max-w-2xl mx-auto">

        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-900 bg-amber-400 py-5 px-4 rounded-xl shadow-lg mb-8">
          Learn Redux Toolkit
        </h1>

        <AddTodo />

        <Todos />

      </div>

    </main>
  )
}

export default App