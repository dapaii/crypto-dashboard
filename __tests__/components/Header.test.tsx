import React from 'react'
import { render, screen } from '@testing-library/react'
import Header from '@/components/Header'

// Mock next/navigation
const mockUsePathname = jest.fn()
jest.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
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

describe('Header component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Rendering', () => {
    it('renders without crashing', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByRole('banner')).toBeInTheDocument()
    })

    it('renders the logo image', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const logo = screen.getByAltText('logo')
      expect(logo).toBeInTheDocument()
      expect(logo).toHaveAttribute('src', 'logo.svg')
    })

    it('renders the logo image with correct dimensions', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const logo = screen.getByAltText('logo')
      expect(logo).toHaveAttribute('width', '132')
      expect(logo).toHaveAttribute('height', '40')
    })

    it('renders the Home navigation link', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByText('Home')).toBeInTheDocument()
    })

    it('renders the All coins navigation link', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByText('All coins')).toBeInTheDocument()
    })

    it('renders the Search Model text', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByText('Search Model')).toBeInTheDocument()
    })

    it('renders a nav element', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByRole('navigation')).toBeInTheDocument()
    })
  })

  describe('Logo link', () => {
    it('logo link points to root path "/"', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const logo = screen.getByAltText('logo')
      // The logo is wrapped in a link
      expect(logo.closest('a')).toHaveAttribute('href', '/')
    })
  })

  describe('Home link active state', () => {
    it('Home link has "is-active" class when pathname is "/"', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('is-active')
    })

    it('Home link does not have "is-active" class when pathname is "/coins"', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).not.toHaveClass('is-active')
    })

    it('Home link does not have "is-active" class when on an unknown path', () => {
      mockUsePathname.mockReturnValue('/unknown')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).not.toHaveClass('is-active')
    })
  })

  describe('Home link "is-home" class', () => {
    it('Home link always has "is-home" class on root path', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('is-home')
    })

    it('Home link always has "is-home" class on /coins path', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('is-home')
    })

    it('Home link always has "is-home" class on any other path', () => {
      mockUsePathname.mockReturnValue('/some/other/path')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('is-home')
    })
  })

  describe('Home link base class', () => {
    it('Home link always has "nav-link" class', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('nav-link')
    })
  })

  describe('All coins link', () => {
    it('All coins link has "is-active" class when pathname is "/coins"', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink).toHaveClass('is-active')
    })

    it('All coins link does not have "is-active" class when pathname is "/"', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink).not.toHaveClass('is-active')
    })

    it('All coins link does not have "is-active" class on unknown path', () => {
      mockUsePathname.mockReturnValue('/dashboard')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink).not.toHaveClass('is-active')
    })

    it('All coins link has "nav-link" class', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink).toHaveClass('nav-link')
    })

    it('All coins link points to "/coins"', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink.closest('a')).toHaveAttribute('href', '/coins')
    })
  })

  describe('Home link does not have "is-home" on All coins link', () => {
    it('All coins link does not have "is-home" class', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      const coinsLink = screen.getByText('All coins')
      expect(coinsLink).not.toHaveClass('is-home')
    })
  })

  describe('Both active states can coexist independently', () => {
    it('when on "/", Home is active and All coins is not', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      expect(screen.getByText('Home')).toHaveClass('is-active')
      expect(screen.getByText('All coins')).not.toHaveClass('is-active')
    })

    it('when on "/coins", All coins is active and Home is not', () => {
      mockUsePathname.mockReturnValue('/coins')
      render(<Header />)
      expect(screen.getByText('All coins')).toHaveClass('is-active')
      expect(screen.getByText('Home')).not.toHaveClass('is-active')
    })

    it('when on an unknown path, neither link is active', () => {
      mockUsePathname.mockReturnValue('/about')
      render(<Header />)
      expect(screen.getByText('Home')).not.toHaveClass('is-active')
      expect(screen.getByText('All coins')).not.toHaveClass('is-active')
    })
  })

  describe('Structural integrity', () => {
    it('contains a header element as root', () => {
      mockUsePathname.mockReturnValue('/')
      const { container } = render(<Header />)
      expect(container.firstChild?.nodeName).toBe('HEADER')
    })

    it('nav is inside the header', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const nav = screen.getByRole('navigation')
      expect(screen.getByRole('banner')).toContainElement(nav)
    })

    it('logo link is inside the header', () => {
      mockUsePathname.mockReturnValue('/')
      render(<Header />)
      const logo = screen.getByAltText('logo')
      const header = screen.getByRole('banner')
      expect(header).toContainElement(logo)
    })
  })
})