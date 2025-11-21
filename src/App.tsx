function App() {
  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <main className="w-full flex gap-5 max-w-5xl">
        <div className="max-w-1/3 w-full">
          {/* FriendList */}
          <div>
            {/* Friend */}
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

            {/* Friend */}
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
          </div>
          {/* List of Friends */}

          {/* Form To Add Friend  */}
          <form className="bg-amber-200 px-4 py-2 mt-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor=""
                className="block space-x-4 flex-1">
                <span>👯</span>
                <span>Friend Name:</span>
              </label>

              <input
                type="text"
                className="bg-white text-gray-900"
              />
            </div>

            <div className="flex items-center ">
              <label
                htmlFor=""
                className="block space-x-4 flex-1">
                <span>🌅</span>
                <span>Image URL</span>
              </label>

              <input
                type="text"
                className="bg-white text-gray-900"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-orange-400 rounded-2xl px-4 py-1 text-center min-w-25 cursor-pointer">
                Add
              </button>
            </div>
          </form>
        </div>

        <div className="min-w-2/3 bg-amber-200 py-3 px-6">
          <h3 className="text-2xl font-semibold text-center mb-4">
            Split the bill with you and Rafia
          </h3>

          <form className="grid grid-cols-3 gap-y-6">
            <div className="col-span-2">💰 Bill Value</div>
            <input
              type="text"
              className="bg-white text-gray-900"
            />

            <div className="col-span-2">🧍‍♂️ Your Expense</div>
            <input
              type="text"
              className="bg-white text-gray-900"
            />

            <div className="col-span-2">🧍‍♂️ Your Expense</div>
            <input
              type="text"
              className="bg-white text-gray-900"
            />

            <div className="col-span-2"> 🤑 Who is paying the bill?</div>
            <select
              name=""
              id=""
              className="bg-white text-gray-900">
              <option value="You">You</option>
              <option value="Rafia">Rafia</option>
            </select>

            <div className="col-span-2"></div>
            <button className="bg-orange-400 font-semibold rounded-2xl px-5 cursor-pointer py-1">
              Split Bill
            </button>
          </form>
        </div>
      </main>
    </section>
  )
}

export default App
