function convert()
{
	event.preventDefault();
	let amt = document.getElementById("amt");
	let msg = document.getElementById("msg");


	let url = "https://api.exchangerate-api.com/v4/latest/USD";
	fetch(url)
	.then(res => res.json())
	.then(data => {
		let DOLLAR = data["rates"]["INR"];
		let aid = parseFloat(amt.value);
		let air = aid*DOLLAR;
		msg.innerHTML = "\u20B9" + air.toFixed(2);
		})
	.catch(err =>{
		console.log("issue" + err);
		});
}