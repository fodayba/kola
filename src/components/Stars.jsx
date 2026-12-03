// A fixed, seeded star field so the sky looks the same on every visit.
function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

const random = seeded(11)
const stars = Array.from({ length: 90 }, () => ({
  left: random() * 100,
  top: random() * 70,
  size: random() > 0.88 ? 2.5 : random() > 0.5 ? 1.6 : 1.1,
  delay: random() * 4,
  duration: 2.5 + random() * 3,
}))

export default function Stars() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {stars.map((star, index) => (
        <span
          key={index}
          className="star absolute rounded-full bg-cream"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
