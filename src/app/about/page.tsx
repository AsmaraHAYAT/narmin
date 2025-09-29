'use client'
import Image from 'next/image'

const About = () => {
  return (
    <div>
      <h1>About Education Hub</h1>
      <p>
        Education Hub is built by educators and tech enthusiasts. Our mission is
        to empower students with authentic and practical knowledge for the
        digital age.
      </p>
      <Image
        src="/about.jpg"
        alt="About Education Hub"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default About
