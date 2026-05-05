const postList = document.querySelector(".posts");
const pagination = document.querySelector(".pagination");

const PAGE_SIZE = 6;
let currentPage = 1;

const getPosts = async () => {
	return await (
		await fetch("https://jsonplaceholder.typicode.com/posts")
	).json();
};

const renderPosts = async () => {
	const posts = await getPosts();
	const start = (currentPage - 1) * PAGE_SIZE;
	const end = start + PAGE_SIZE;

	postList.innerHTML = "";

	posts.slice(start, end).forEach((post) => {
		const li = document.createElement("li");
		const div = document.createElement("div");
		const pTitle = document.createElement("p");
		const pBody = document.createElement("p");

		li.setAttribute("class", "posts__item");
		div.setAttribute("class", "posts__content-group");
		pTitle.setAttribute("class", "posts__title");
		pBody.setAttribute("class", "posts__body");

		pTitle.textContent = `${post.id}. ${post.title}`;
		pBody.textContent = post.body;

		div.append(pTitle, pBody);
		li.append(div);
		postList.append(li);
	});
};

const renderPagination = async () => {
	let posts = await getPosts();
	const TOTAL_PAGES = Math.ceil(posts.length / PAGE_SIZE);

	pagination.innerHTML = "";

	for (let i = 1; i <= TOTAL_PAGES; i++) {
		const li = document.createElement("li");
		const button = document.createElement("button");

		li.setAttribute("class", "pagination__item");
		li.append(button);

		button.setAttribute("class", "pagination__page-control");
		button.textContent = i;
		button.addEventListener("click", () => goTo(i));

		pagination.append(li);
	}
};

const goTo = (page) => {
	currentPage = page;
	renderPagination();
	renderPosts();
};

renderPagination();
renderPosts();
