import React from 'react'
import { render, screen } from '@testing-library/react'
import RootLayout, { metadata } from '@/app/layout'

// Mock next/navigation for Header's usePathname
jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

// Mock next/link
jest.mock('next/link', () => {
  const MockLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  )
  MockLink.displayName = 'MockLink'
  return MockLink
})

// Mock next/image
jest.mock('next/image', () => {
  const MockImage = ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={width} height={height} />
  )
  MockImage.displayName = 'MockImage'
  return MockImage
})

// Mock next/font/google - next/jest usually handles this, but let's be explicit
jest.mock('next/font/google', () => ({
  Geist: () => ({ variable: '--font-geist-sans', className: 'geist-sans' }),
  Geist_Mono: () => ({ variable: '--font-geist-mono', className: 'geist-mono' }),
  JetBrains_Mono: () => ({ variable: '--font-mono', className: 'jetbrains-mono' }),
}))

describe('RootLayout', () => {
  describe('metadata export', () => {
    it('exports metadata with correct title', () => {
      expect(metadata.title).toBe('Coin Micin Dashboard')
    })

    it('exports metadata with correct description', () => {
      expect(metadata.description).toBe('A dashboard for monitoring cryptocurrency prices and trends.')
    })

    it('exports metadata as an object', () => {
      expect(metadata).toBeInstanceOf(Object)
    })
  })

  describe('RootLayout rendering', () => {
    it('renders children content', () => {
      render(
        <RootLayout>
          <div data-testid="child-content">Test Child</div>
        </RootLayout>
      )
      expect(screen.getByTestId('child-content')).toBeInTheDocument()
    })

    it('renders the Header component', () => {
      render(
        <RootLayout>
          <div>Test Child</div>
        </RootLayout>
      )
      // Header renders a logo image and nav links
      expect(screen.getByAltText('logo')).toBeInTheDocument()
    })

    it('renders the Header nav links', () => {
      render(
        <RootLayout>
          <div>Test Child</div>
        </RootLayout>
      )
      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('All coins')).toBeInTheDocument()
    })

    it('html element has "dark" class', () => {
      render(
        <RootLayout>
          <div>Test Child</div>
        </RootLayout>
      )
      // In jsdom, React attaches <html> and <body> directly to the document singleton
      expect(document.documentElement).toHaveClass('dark')
    })

    it('html element has lang="en" attribute', () => {
      render(
        <RootLayout>
          <div>Test Child</div>
        </RootLayout>
      )
      expect(document.documentElement).toHaveAttribute('lang', 'en')
    })

    it('body element has correct classes', () => {
      render(
        <RootLayout>
          <div>Test Child</div>
        </RootLayout>
      )
      expect(document.body).toHaveClass('min-h-full')
      expect(document.body).toHaveClass('flex')
      expect(document.body).toHaveClass('flex-col')
    })

    it('children are rendered inside the body', () => {
      render(
        <RootLayout>
          <div data-testid="child-inside-body">Child</div>
        </RootLayout>
      )
      const child = screen.getByTestId('child-inside-body')
      expect(document.body).toContainElement(child)
    })

    it('Header is rendered before children in the DOM', () => {
      const { container } = render(
        <RootLayout>
          <div data-testid="child-content">Child</div>
        </RootLayout>
      )
      const logo = screen.getByAltText('logo')
      const child = screen.getByTestId('child-content')
      // Header's logo should appear before children in the DOM
      const logoPosition = logo.compareDocumentPosition(child)
      // DOCUMENT_POSITION_FOLLOWING = 4
      expect(logoPosition & Node.DOCUMENT_POSITION_FOLLOWING).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })
  })
})

describe('Header integration in layout', () => {
  it('Header renders correctly within layout at root path', () => {
    render(
      <RootLayout>
        <p>Home content</p>
      </RootLayout>
    )
    const homeLink = screen.getByText('Home')
    expect(homeLink).toHaveClass('is-active')
    expect(homeLink).toHaveClass('is-home')
  })
})