export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#b30000] flex justify-center items-center px-8 py-20">
      <div className="max-w-3xl w-full text-center">
        <h1 className="text-5xl font-extrabold mb-8 text-white">About Me</h1>
        <p className="text-lg leading-relaxed bg-[#800000] p-8 rounded-2xl shadow-xl text-white/90">
          Hi! I'm <span className="font-semibold">Ranilyn Pamplona</span>,
          a 20-year-old BSIT student from Naga College Foundation. I was born and raised in
          <span className="font-semibold"> Camarines Sur</span>.
          <br /><br />
          We are a family of four, and I'm the <span className="font-semibold">bunso</span>,
          which means I'm the youngest in the family.
          <br /><br />
          I enjoy playing online games, cooking, and relaxing. In my free time, I like wasting time
          scrolling on my phone and watching cooking tutorials. I also love learning new things
          through short videos, random tips, and fun content online.
          <br /><br />
          I'm a simple person who enjoys peaceful moments, good food, and anything that makes my day feel lighter.
        </p>
      </div>
    </div>
  );
}
