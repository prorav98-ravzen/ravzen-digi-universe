import Image from 'next/image'

const software = [
  { name: 'Adobe Photoshop', src: 'https://cdn.simpleicons.org/adobephotoshop/E9A46B', className: 'software-float--photoshop' },
  { name: 'Adobe Illustrator', src: 'https://cdn.simpleicons.org/adobeillustrator/E9A46B', className: 'software-float--illustrator' },
  { name: 'Adobe InDesign', src: 'https://cdn.simpleicons.org/adobeindesign/E9A46B', className: 'software-float--indesign' },
  { name: 'ChatGPT', src: 'https://cdn.simpleicons.org/openai/E9A46B', className: 'software-float--chatgpt' },
  { name: 'Google Gemini', src: 'https://cdn.simpleicons.org/googlegemini/E9A46B', className: 'software-float--gemini' },
]

/** Decorative brand marks; kept outside the accessibility tree and never intercept input. */
export default function FloatingSoftwareIcons() {
  return (
    <div className="ravzen-software-atmosphere" aria-hidden="true">
      {software.map((item) => (
        <span className={`software-float ${item.className}`} key={item.name}>
          <Image src={item.src} alt="" width={48} height={48} unoptimized />
        </span>
      ))}
      <span className="software-float software-float--signmaster">
        <span className="software-float__signmaster">SM</span>
      </span>
    </div>
  )
}
