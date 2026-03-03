import React, { createContext, useEffect, useState } from 'react'

var ProductContext = createContext()

function ProductProvider(props) {
  var [products, setProducts] = useState([])
  var [loading, setLoading] = useState(true)

  function getProducts() {
    setLoading(true)

    fetch('https://dummyjson.com/products')
      .then(function(res) {
        return res.json()
      })
      .then(function(data) {
        if (data && data.products) {
          setProducts(data.products)
        } else {
          setProducts([])
        }
        setLoading(false)
      })
      .catch(function() {
        setProducts([])
        setLoading(false)
      })
  }

  useEffect(function() {
    getProducts()
  }, [])

  return (
    <ProductContext.Provider value={{ products: products, loading: loading, getProducts: getProducts }}>
      {props.children}
    </ProductContext.Provider>
  )
}

export { ProductContext, ProductProvider }
