import EmployeeCount from './EmpCount.jsx'
import AddEmployee from './AddEmp.jsx'
import EmployeeList from './EmpList.jsx'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Welcome from './Myapp.jsx'
import Product from './Product.jsx'
import DiscountCalculator from './DiscountCalculator.jsx'
import ClickCounter from './Counter.jsx'
import EmojiCounter from './EmojiCounter.jsx'
import WeatherMoodWidget from './WeatherMoodWidget.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Welcome name="Bikram Khasu" />
    <Product productName="Laptop" price={800} />
    <DiscountCalculator productName="Headphones" price={150} />

    <hr />
    <ClickCounter />
    <EmojiCounter pic="Love" />
    <EmojiCounter pic="Sad" />
    <EmojiCounter pic="Like" />

    <hr />
    <h2>My Mood Weather Widget</h2>
    <WeatherMoodWidget weather="Sunny" />
    <WeatherMoodWidget weather="Rainy" />
    <WeatherMoodWidget weather="Cloudy" />
        <hr />
    <h2>Week 9: Employee Management</h2>
    <EmployeeCount />
    <AddEmployee />
    <EmployeeList />
  </StrictMode>
)