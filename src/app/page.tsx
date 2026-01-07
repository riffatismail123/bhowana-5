import React from 'react'

const Page = () => {
  return (
    <div className="relative min-h-screen w-full bg-[url('/bg7.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center" >   
      <figure className="bg-slate-300 dark:bg-slate-700 rounded-xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-items-center gap-8">
          
          <img className="w-44 h-44 md:w-60 md:h-60 rounded-full " src="/award.jpeg" alt="Award"/>
          
          <div className="max-w-sm text-center">
            <blockquote>
              <p className="text-justify font-bold leading-relaxed">
                Success is a mosaic, made of small wins, hard lessons, and relentless belief. The world rewards those who build bridges between dreams and actions.
              </p>
            </blockquote>
            <figcaption className="mt-4 font-bold">
              <div className="text-slate-800 dark:text-sky-400">
                Riffat Ismail
              </div>
              <div className="text-slate-700 dark:text-slate-500">
                PAIB Bhowana
              </div>
            </figcaption>
          </div>
          
          <img className="w-44 h-44 md:w-60 md:h-60 rounded-full object-cover" src="/riffat.award.jpeg" alt="Riffat Award"/>
        </div>
      </figure>
    </div>
  )
}

export default Page