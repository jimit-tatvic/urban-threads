import { createServerFn } from '@tanstack/react-start'

export type Product = {
  id: string
  name: string
  price: number
  category: string
  image: string
  description: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Urban Streetwear Hoodie',
    price: 59.99,
    category: 'tops',
    image: '/images/product_hoodie_1786424975948.png',
    description: 'A comfortable, dark solid hoodie perfect for streetwear styles.'
  },
  {
    id: '2',
    name: 'Space Adventure Tee',
    price: 29.99,
    category: 'tops',
    image: '/images/product_tee_1786424990814.png',
    description: 'Vibrant graphic t-shirt featuring a retro space adventure design.'
  },
  {
    id: '3',
    name: 'Classic Blue Denim',
    price: 69.99,
    category: 'bottoms',
    image: '/images/product_jeans_1786425005039.png',
    description: 'Timeless blue denim jeans for everyday wear.'
  },
  {
    id: '4',
    name: 'City Kinetic Sneakers',
    price: 89.99,
    category: 'shoes',
    image: '/images/product_sneakers_1786425683648.png',
    description: 'Modern city sneakers with dynamic style and comfort.'
  }
]

export type CartItem = {
  product: Product
  quantity: number
}

// In-memory mock store
let cart: CartItem[] = []

export const getProductsFn = createServerFn({ method: 'GET' })
  .validator((search?: { category?: string, sort?: string, q?: string }) => search)
  .handler(async ({ data: search }) => {
    let result = [...products]
    
    if (search?.category) {
      result = result.filter(p => p.category === search.category)
    }
    
    if (search?.q) {
      const query = search.q.toLowerCase()
      result = result.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query))
    }
    
    if (search?.sort) {
      if (search.sort === 'price_asc') result.sort((a, b) => a.price - b.price)
      if (search.sort === 'price_desc') result.sort((a, b) => b.price - a.price)
    }
    
    return result
  })

export const getProductByIdFn = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    return products.find(p => p.id === id) || null
  })

export const getCartFn = createServerFn({ method: 'GET' })
  .handler(async () => {
    return cart
  })

export const addToCartFn = createServerFn({ method: 'POST' })
  .validator((payload: { productId: string, quantity?: number }) => payload)
  .handler(async ({ data: { productId, quantity = 1 } }) => {
    const product = products.find(p => p.id === productId)
    if (!product) throw new Error('Product not found')
    
    const existing = cart.find(item => item.product.id === productId)
    if (existing) {
      existing.quantity += quantity
    } else {
      cart.push({ product, quantity })
    }
    return cart
  })

export const updateCartItemFn = createServerFn({ method: 'POST' })
  .validator((payload: { productId: string, quantity: number }) => payload)
  .handler(async ({ data: { productId, quantity } }) => {
    if (quantity <= 0) {
      cart = cart.filter(item => item.product.id !== productId)
    } else {
      const existing = cart.find(item => item.product.id === productId)
      if (existing) existing.quantity = quantity
    }
    return cart
  })
