import React, { useState } from 'react'
import ProductList from './components/ProductList'

function App() {
  var [search, setSearch] = useState('')
  var [maxPrice, setMaxPrice] = useState('')

  function changeSearch(e) {
    setSearch(e.target.value)
  }

  function changePrice(e) {
    setMaxPrice(e.target.value)
  }

  return (
    <div className="page">
      <div className="catalog">
        <div className="catalog__top">
          <h1 className="catalog__title">Product catalog</h1>
          <p className="catalog__text">Search and filter simple list</p>
        </div>

        <div className="catalog__filters">
          <div className="catalog__field">
            <label className="catalog__label">Search</label>
            <input
              className="catalog__input"
              type="text"
              value={search}
              onChange={changeSearch}
              placeholder="Enter name"
            />
          </div>

          <div className="catalog__field">
            <label className="catalog__label">Max price</label>
            <input
              className="catalog__input"
              type="number"
              value={maxPrice}
              onChange={changePrice}
              placeholder="Enter price"
            />
          </div>
        </div>

        <ProductList search={search} maxPrice={maxPrice} />
      </div>
    </div>
  )
}

export default App
