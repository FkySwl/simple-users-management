import UserLists from "./components/UserLists.jsx"


function App() {

  return (
    <>
      <div className="flex flex-col gap-4 items-center mt-4">
        <h1 className="block text-5xl text-center text-slate-100 font-bold">Simple Users Management</h1>
        <UserLists />
      </div>
    </>
  )
}

export default App
