import React, { useContext, useMemo } from 'react'
import { ProductContext } from '../context/ProductContext'
import ProductCard from './ProductCard'

function ProductList(props) {
  var search = props.search
  var maxPrice = props.maxPrice
  var data = useContext(ProductContext)
  var products = data.products
  var loading = data.loading

  var list = useMemo(function() {
    return products.filter(function(item) {
      var okName = true
      var okPrice = true

      if (search.trim() !== '') {
        okName = item.title.toLowerCase().indexOf(search.toLowerCase()) !== -1
      }

      if (maxPrice !== '') {
        okPrice = item.price <= Number(maxPrice)
      }

      return okName && okPrice
    })
  }, [products, search, maxPrice])

  if (loading) {
    return <p className="catalog__info">Loading...</p>
  }

  if (list.length === 0) {
    return <p className="catalog__info">Nothing found</p>
  }

  return (
    <div className="catalog__grid">
      {list.map(function(item) {
        return <ProductCard key={item.id} item={item} />
      })}
    </div>
  )
}

export default ProductList
