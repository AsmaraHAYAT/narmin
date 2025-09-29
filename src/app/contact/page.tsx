'use client'
import Image from 'next/image'

const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>
        Have questions, suggestions or partnership ideas? We’d love to hear from
        you at <strong>contact@educationhub.com</strong>.
      </p>
      <Image
        src="/contact.jpg"
        alt="Contact Education Hub"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Contact
