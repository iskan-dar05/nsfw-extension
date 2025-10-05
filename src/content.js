window.addEventListener("load", () => {
	let images = Array.from(document.images);
	images.forEach(img => {
		console.log("Found image", img.src)
	
