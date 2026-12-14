function App() {
  return (
    <>
      <div className="bg-white max-w-2xl mx-auto mt-18 p-4 rounded-md shadow-xl">
        <header>
          <h1 className="text-3xl">Personal information</h1>
          <p className="border-b border-gray-400">Fill out the fields marked with (*)</p>
        </header>

        <main>
          <p>About you</p>
          <form action="" className="flex flex-col">

          <label htmlFor="fullname">Full name *</label>
          <input type="text" id="fullname" name="fullname" placeholder="Value" required/>

          <label htmlFor="email">Email *</label>
          <input type="email" id="email" name="email" placeholder="Value" required/>

          <label htmlFor="">Phone number - Optional</label>
          <input type="tel" id="phone" name="phone" placeholder="Value"/>


          <button type="submit">Submit form</button>
          </form>
        </main>
      </div>
    </>
  );
}

export default App;
