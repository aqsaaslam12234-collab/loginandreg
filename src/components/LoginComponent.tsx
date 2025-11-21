const LoginComponent = () => {
  return (
    <div className="min-h-screen flex justify-center items-center p-6">
      <div className="relative w-full max-w-md">
        <div className=" absolute inset-0 bg-gradient-to-r from-violet-300 to-violet-600 -skew-y-6 sm-skew-y-0 sm:-rotate-6 rounded-3xl shadow-lg"></div>
        <div className="relative bg-white shadow-lg p-8 rounded-3xl sm:p-10">
          <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
          <div className=" space-y-6 ">
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                className="w-full peer border-b-2 border-gray-300 text-gray-900 focus:outline-none
            focus:border-violet-500 placeholder-transparent h-10"
              />
              <label
                htmlFor="email"
                className="absolute left-0 -top-3 text-gray-500  text-sm 
            peer-placeholder-shown:top-2 transition-all peer-focus:-top-3
            peer-placeholder-shown:text-base
            peer-placeholder-shown:text-gray-400
            peer-focus:text-sm
            peer-focus:text-gray-600"
              >
                Email
              </label>
            </div>
            <div className="relative">
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                className="w-full peer border-b-2 border-gray-300 text-gray-900 focus:outline-none
            focus:border-violet-500 placeholder-transparent h-10"
              />
              <label
                htmlFor="password"
                className="absolute left-0 -top-3 text-gray-500  text-sm 
            peer-placeholder-shown:top-2 transition-all peer-focus:-top-3
            peer-placeholder-shown:text-base
            peer-placeholder-shown:text-gray-400
            peer-focus:text-sm
            peer-focus:text-gray-600"
              >
                Password
              </label>
            </div>
            <button className="w-full bg-violet-500 text-white rounded-md py-2 text-center hover:bg-violet-600 transition">Login</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginComponent;
