import {
  Hero,
  SystemsGrid,
  Philosophy,
  CodeExamples,
  Installation,
  Footer,
  Navbar,
} from '@/components/landing'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Navbar />
      <Hero />
      <SystemsGrid />
      <Philosophy />
      <CodeExamples />
      <Installation />
      <Footer />
    </main>
  )
}
