import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import Hero from '@/components/Hero'

function renderHero() {
  return render(
    <BrowserRouter>
      <MotionConfig reducedMotion="always">
        <Hero />
      </MotionConfig>
    </BrowserRouter>
  )
}

describe('Hero', () => {
  it('renders the main h1 heading', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('primary CTA links to the sign-up form (#cta)', () => {
    renderHero()
    expect(screen.getByRole('link', { name: /request early access/i })).toHaveAttribute(
      'href',
      '/#cta'
    )
  })

  it('secondary CTA links directly to the sample report', () => {
    renderHero()
    expect(screen.getByRole('link', { name: /view a sample report/i })).toHaveAttribute(
      'href',
      '/#analyzer-demo'
    )
  })

  it('renders trust badges', () => {
    renderHero()
    expect(screen.getByText(/Sample authentication checks/)).toBeInTheDocument()
    expect(screen.getByText(/No payment to request access/i)).toBeInTheDocument()
  })
})
