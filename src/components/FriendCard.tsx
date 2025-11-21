export default function FriendCard() {
  return (
    <div className="flex items-center p-1 gap-4">
      <div className="w-15 h-15 rounded-full bg-orange-500">
        <img
          src=""
          alt=""
          className="w-full h-full"
        />
      </div>

      <div className="flex-1">
        <h2>Rafia</h2>
        <p>You owe Rafia 7$</p>
      </div>
      <button className="bg-orange-400 font-semibold rounded-2xl px-5 cursor-pointer py-1">
        Select
      </button>
    </div>
  )
}
