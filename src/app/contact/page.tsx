export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-[#800000] flex justify-center items-center px-8 py-20">
      <div className="max-w-3xl w-full text-center">
        <h1 className="text-5xl font-extrabold mb-8 text-white">Contact</h1>

        <div className="bg-[#b30000] p-10 rounded-2xl shadow-2xl">
          <p className="text-xl mb-4 text-white">
            <b>Email:</b> rpamplona@gbox.ncf.edu.ph
          </p>
          <p className="text-xl mb-4 text-white">
            <b>Phone:</b> 09109051313
          </p>
          <p className="text-xl mb-2 text-white">
            <b>Instagram:</b>{" "}
            <a className="underline" href="https://www.instagram.com/ran_lvn">
              @ran_lvn
            </a>
          </p>
          <p className="text-xl text-white">
            <b>Facebook:</b>{" "}
            <a className="underline" href="https://www.facebook.com/Ranlvnyy">
              Ranlvnyy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
