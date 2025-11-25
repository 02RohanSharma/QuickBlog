function Newsletter() {
  return (
    <div className='mt-20 pb-0 sm:pb-10 flex flex-col items-center gap-3 text-center m-auto w-60 sm:w-80 lg:w-120'>
      <h1 className="text-xl sm:text-4xl text-gray-800">Never Miss a Blog!</h1>
      <p className="text-xs sm:text-sm text-gray-500">Subscribe to get the latest blog, new tech, and exclusive news.</p>

      <form className="mt-5 w-full flex justify-between gap-5 border border-gray-400 rounded-md overflow-hidden">
        <input type="email" placeholder="Enter your email id" className="w-full px-4 outline-none text-xs sm:text-base" required/>
        <button type="submit" className="bg-primary text-white px-2 py-2 sm:px-5 sm:py-3 text-xs sm:text-lg hover:scale-105 transition-all cursor-pointer">Subscribe</button>
      </form>
    </div>
  )
}

export default Newsletter
