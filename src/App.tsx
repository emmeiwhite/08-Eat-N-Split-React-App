import AddFriendForm from './components/AddFriendForm'
import FriendList from './components/FriendList'
import SplitWithFriendForm from './components/SplitWithFriendForm'

function App() {
  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <main className="w-full flex gap-5 max-w-5xl">
        <div className="max-w-1/3 w-full">
          {/* List of Friends */}
          <FriendList />
          {/* Form To Add Friend  */}
          <AddFriendForm />
        </div>

        {/* SplitWithFriendForm */}
        <SplitWithFriendForm />
      </main>
    </section>
  )
}

export default App
