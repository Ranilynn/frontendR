export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#800000] text-white px-8 py-20">
      <h1 className="text-6xl font-extrabold mb-6">Welcome to My Homepage</h1>
      <p className="text-xl text-white/90 max-w-xl text-center">
        This is the home page. You can navigate to About, Education, Hobbies, and Contact sections using the menu.
      </p>
    </div>
  );
}
