import {
  Hero,
  SystemsGrid,
  Philosophy,
  CodeExamples,
  Installation,
  Footer,
} from '@/components/landing'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Hero />
      <SystemsGrid />
      <Philosophy />
      <CodeExamples />
      <Installation />
      <Footer />
    </main>
  )
}
