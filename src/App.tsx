import { useEffect, useState } from "react";

// add custom alert for the form

function App() {
  const [form, setForm] = useState({ fullname: "", email: "", phone: "" });

  const [errors, setErrors] = useState({ fullname: "", email: "" });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newError = {
      fullname: "",
      email: "",
    };

    if (form.email.trim() === "") {
      newError.email = "please the fill input email properly";
    }

    if (form.fullname.trim() === "") {
      newError.fullname = "please fill the input fullname properly";
    }

    setErrors(newError);

    if (newError.fullname || newError.email) return;

    await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  };

  useEffect(() => {
    if (!errors) return;

    const timer = setTimeout(() => {
      setErrors({ fullname: "", email: "" });
    }, 3000);

    return () => clearTimeout(timer);
  }, [errors]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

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
          <form
            onSubmit={handleSubmit}
            id="formEasy"
            className="flex flex-col space-y-6 "
          >
            <div className="flex flex-col">
              <label htmlFor="fullname">Full name *</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="full name"
                className="border max-w-xs py-1 px-2"
                value={form.fullname}
                onChange={handleChange}
              />
              {errors.fullname && (
                <p className="text-red-500 text-sm font-semibold">
                  {errors.fullname}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="email"
                className="border max-w-xs py-1 px-2"
                onChange={handleChange}
                value={form.email}
              />
              {errors.email && (
                <p className="text-red-500 text-sm font-semibold">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="">Phone number - Optional</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="phone number"
                className="border max-w-xs py-1 px-2"
                onChange={handleChange}
                value={form.phone}
              />
            </div>

            <button className="bg-gray-500 hover:bg-sky-700 max-w-fit p-2 text-white rounded-xs focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700">
              Submit form
            </button>
          </form>
        </main>
      </div>
    </>
  );
}

export default App;
