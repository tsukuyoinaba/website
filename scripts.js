document.addEventListener('click', (event) => {
	const link = event.target.closest('a.notlink');

	if (link) {
		event.preventDefault();
		alert('暫不提供');
	}
});
