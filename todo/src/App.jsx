import { CategoryFilter } from './components/CategoryFilter';
import { ProductList } from './components/ProductList';

function App() {

  return (
    <>
        <div style={{ padding: 40 }}>
            <CategoryFilter />
            <ProductList />
        </div>

    </>
  )
}

export default App
