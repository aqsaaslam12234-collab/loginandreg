const ProfileCard = () => {
  return (
    <div className="h-screen bg-slate-100 flex justify-center items-center p-8">
      <div className="container bg-white shadow-xl w-90">
        <div className="h-32 overflow-hidden">
          <img
            className="w-full"
            src="https://images.unsplash.com/photo-1496715976403-7e36dc43f17b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="cover"
          />
        </div>
        <div className="flex justify-center px-5 -mt-12">
          <img
            className="h-32 w-32 bg-white p-2 rounded-full"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="profile"
          />
        </div>
        <div className="text-center px-14">
          <h2 className="text-gray-800 text-3xl font-bold">Aqsa Aslam</h2>
          <p className="text-gray-400 mt-2">@aqsaaslam</p>
          <p className="text-gray-500 mt-2 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit est,
            facilis perferendis laudantium iure corporis, eveniet distinctio
            incidunt eligendi voluptatem error velit modi repellat et?
          </p>
        </div>
        <hr className="mt-6" />
        <div className="flex text-gray-500">
          <div className="w-1/2 text-center p-4 hover:bg-violet-200 cursor-pointer">
            <p>
              <span className="font-semibold">4.5 k</span>Followers
            </p>
          </div>
          <div className="border"></div>
          <div className="w-1/2 text-center p-4 hover:bg-violet-200 cursor-pointer">
            <p>
              <span className="font-semibold">1.5 k</span>Following
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
