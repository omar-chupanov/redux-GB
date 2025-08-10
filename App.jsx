import './App.css'
import AddProductForm from './components/AddProductForm';
import ProductList from './components/ProductList';

function App() {

  return (
    <>
      <div className='app'>
        <h1>Управление каталогом продуктов</h1>
        <AddProductForm />
        <ProductList />
      </div>
    </>
  )
}

export default App
