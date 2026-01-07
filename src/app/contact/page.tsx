import React from 'react'

const page = () => {
  return (
    <div className="relative min-h-screen w-full bg-[url('/bg7.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center" >   
        <figure className=" bg-slate-300 rounded-xl dark:bg-slate-800">
  <img className="w-54 h-54 md:w-78 md:h-auto md:rounded-none rounded-full mx-auto" src="/cnt1.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center">
    <blockquote>
      <p className="text-center font-medium">
       Let's build Your AI Future Together
      </p>
    </blockquote>
    <figcaption className="font-bold">
      <div className="text-sky-700 dark:text-sky-400">
        Riffat Ismail
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        PAIB, Bhowana
      </div>
    </figcaption>
    <div className="pt-4">
      <a 
        href="https://wa.me/923485113661" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full transition duration-300"
      >
        <svg className="w-15 h-15" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
        </svg>
        Contact on WhatsApp
      </a>
    </div>
  </div>
</figure>
</div>

 
  )
}

export default page