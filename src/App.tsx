import { useState } from 'react'
import AddFriendForm from './components/AddFriendForm'
import FriendList from './components/FriendList'
import SplitWithFriendForm from './components/SplitWithFriendForm'

/**
 * MENTAL MODEL:
🔥 Why store balance in the friends list state?
Imagine:

You split a bill

Then select a different friend

Then come back again later

The updated balance must still be there

So balance must live where the friend list lives:
➡️ in App.tsx state
 * 
 */
export type FriendType = {
  id: number
  friendName: string
  img: string
  balance: number
}

export type CustomPayer = 'you' | 'friend'
function App() {
  // Since from the list the selected items details are used in SplitWithFriendForm, we better keep our friend list state already lifted up to have more control on children and calculations to make

  const [friends, setFriends] = useState<FriendType[]>([
    {
      id: 1,
      friendName: 'Mr. Rouf',
      img: 'https://i.pravatar.cc/100',
      balance: 0
    }
  ])
  const [friendSelected, setFriendSelected] = useState<FriendType>({
    id: 0,
    friendName: '',
    img: '',
    balance: 0
  })

  function addFriend(friend: FriendType) {
    setFriends([...friends, friend])
  }

  function handleFriendSelected(friend: FriendType) {
    console.log(friend)
    setFriendSelected(friend)
  }

  // Here, again bevaior flow is child ---> parent
  function onBillSubmit(updatedFriend: FriendType) {
    console.log(updatedFriend)

    /** With map, we'll only update the friend in the friendlist with whom we had a meal and splitted amounts */

    const updatedFriendsArr = friends.map(fr => (fr.id === updatedFriend.id ? updatedFriend : fr))

    setFriends(updatedFriendsArr)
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
        <SplitWithFriendForm
          friendSelected={friendSelected}
          onBillSubmit={onBillSubmit}
        />
      </main>
    </section>
  )
}

export default App
