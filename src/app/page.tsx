'use client'
import Image from 'next/image'

const Home = () => {
  return (
    <div>
      <h1>Welcome to Education Hub</h1>
      <p>
        Explore a world of learning resources, guides and tutorials designed to
        make education accessible and engaging for everyone.
      </p>
      <Image
        src="/learning.jpg"
        alt="Learning illustration"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Home
