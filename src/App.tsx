function App() {
  return (
    <>
      <div className="bg-white max-w-2xl mx-auto mt-18 px-6 py-5 rounded-md shadow-xl font-dmsans ">
        <header className="space-y-3">
          <h1 className="text-3xl">Personal information</h1>
          <p className="border-b border-gray-400 pb-3">
            Fill out the fields marked with (*)
          </p>
        </header>

        <main>
          <p className="pt-2 pb-4 text-lg">About you</p>
          <form action="" className="flex flex-col space-y-6 ">
            <div className="flex flex-col">
              <label htmlFor="fullname">Full name *</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="Value"
                required
                className="border max-w-xs py-1 px-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Value"
                required
                className="border max-w-xs py-1 px-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Phone number - Optional</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Value"
                className="border max-w-xs py-1 px-2"
              />
            </div>

            <button type="submit" className="bg-gray-500 max-w-fit p-2 text-white rounded-xs">Submit form</button>
          </form>
        </main>
      </div>
    </>
  );
}

export default App;
