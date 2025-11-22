import { useState } from 'react'
import AddFriendForm from './components/AddFriendForm'
import FriendList from './components/FriendList'
import SplitWithFriendForm from './components/SplitWithFriendForm'

export type FriendType = {
  friendName: string
  img: string
}

function App() {
  // Since from the list the selected items details are used in SplitWithFriendForm, we better keep our friend list state already lifted up to have more control on children and calculations to make

  const [friends, setFriends] = useState<FriendType[]>([
    {
      friendName: 'Mr. Rouf',
      img: 'https://i.pravatar.cc/100'
    }
  ])
  const [friendSelected, setFriendSelected] = useState<FriendType>({
    friendName: '',
    img: ''
  })

  function addFriend(friend: FriendType) {
    setFriends([...friends, friend])
  }

  function handleFriendSelected(friend: FriendType) {
    console.log(friend)
    setFriendSelected(friend)
  }

  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <main className="w-full flex gap-5 max-w-5xl">
        <div className="max-w-2/5 w-full">
          {/* List of Friends */}
          <FriendList
            friends={friends}
            handleFriendSelected={handleFriendSelected}
          />
          {/* Form To Add Friend  */}
          <AddFriendForm addFriend={addFriend} />
        </div>

        {/* SplitWithFriendForm */}
        <SplitWithFriendForm friendSelected={friendSelected} />
      </main>
    </section>
  )
}

export default App
