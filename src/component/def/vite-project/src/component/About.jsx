import React from 'react'

const About = () => {
  return (
    <>
        <div className="over_view flex justify-around   bg-slate-400 ">
        <div className="part mt-16">
          <h1 className=" text-3xl"> overview</h1>
          < p  className=" font-mono">
            At CodesVista, we are a reliable software development partner <br />
            committed to delivering innovative, high-quality solutions that <br />
            facilitate business transformation. Our team, with a thorough <br />
            understanding of contemporary technologies and industry best <br />
            practices, collaborates to provide businesses with customized <br />
            solutions that address their unique challenges
          </p>
        </div>
        <div className="pic w-52 mt-16 rounded-2xl  border - border-blue-800">
            <img src="/logo.png" alt="" />
        </div>
      </div>
    </>
  )
}

export default About
