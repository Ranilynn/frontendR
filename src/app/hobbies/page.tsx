export default function HobbiesPage() {
  return (
    <div className="min-h-screen w-full bg-[#b30000] flex justify-center items-center px-8 py-20">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-extrabold mb-10 text-white">My Hobbies</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
            🎮
            <h2 className="text-2xl font-bold mt-2 text-white">Online Gaming</h2>
            <p className="mt-2 text-white/90">
              I play for fun, focus, relaxation, and sometimes competition.
            </p>
          </div>

          <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
            🎥
            <h2 className="text-2xl font-bold mt-2 text-white">Watching Videos</h2>
            <p className="mt-2 text-white/90">
              Random videos, cooking tutorials, and anything interesting always grab my attention.
            </p>
          </div>

          <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
            🍳
            <h2 className="text-2xl font-bold mt-2 text-white">Cooking</h2>
            <p className="mt-2 text-white/90">
              I love experimenting with new recipes and enjoying delicious meals.
            </p>
          </div>

          <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
            😴
            <h2 className="text-2xl font-bold mt-2 text-white">Sleeping</h2>
            <p className="mt-2 text-white/90">
              The best hobby ever — peaceful, relaxing, and refreshing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
