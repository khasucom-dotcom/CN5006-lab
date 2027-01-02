const DiscountCalculator = ({ productName, price }) => {

  // runs when the button is clicked
  const calculateDiscount = () => {
    const discount = document.getElementById("discountRate").value;
    const finalPrice = Number(price) - (Number(price) * Number(discount) / 100);

    document.getElementById("discountMessage").innerHTML =
      `<b style="color:blue">Price after ${discount}% discount: £${finalPrice.toFixed(2)}</b>`;
  };

  return (
    <div>
      <h2>{productName}</h2>
      <p>Original Price: £{price}</p>

      <label>Enter Discount (%): </label>
      <input type="number" id="discountRate" />
      <br /><br />

      <button onClick={calculateDiscount}>Calculate Discount</button>

      <p id="discountMessage"></p>
    </div>
  );
};

export default DiscountCalculator;