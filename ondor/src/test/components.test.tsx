import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../components/Button'
import Card from '../components/Card'
import RingGauge from '../components/RingGauge'

describe('Button', () => {
  it('renders its children text', () => {
    render(<Button>Дарах</Button>)
    expect(screen.getByText('Дарах')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    let clicked = false
    render(<Button onClick={() => (clicked = true)}>Дарах</Button>)
    fireEvent.click(screen.getByText('Дарах'))
    expect(clicked).toBe(true)
  })

  it('does not call onClick when disabled', () => {
    let clicked = false
    render(
      <Button disabled onClick={() => (clicked = true)}>
        Дарах
      </Button>
    )
    fireEvent.click(screen.getByText('Дарах'))
    expect(clicked).toBe(false)
  })
})

describe('Card', () => {
  it('renders children inside a container', () => {
    render(<Card>Тест агуулга</Card>)
    expect(screen.getByText('Тест агуулга')).toBeInTheDocument()
  })
})

describe('RingGauge', () => {
  it('renders the provided label', () => {
    render(<RingGauge value={75} label="75" sublabel="Оноо" />)
    expect(screen.getByText('75')).toBeInTheDocument()
    expect(screen.getByText('Оноо')).toBeInTheDocument()
  })
})
