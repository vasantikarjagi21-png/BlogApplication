// ==========================================
// HOME PAGE - EXPLORE BLOGS
// ==========================================

const exploreButton = document.querySelector(".hero button");

if (exploreButton) {
    exploreButton.addEventListener("click", function () {
        document.querySelector(".blogs").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ==========================================
// HOME PAGE - READ MORE
// ==========================================

const readButtons = document.querySelectorAll(".blog-card button");

readButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert("This blog will be available soon!");

    });

});


// ==========================================
// LOGIN FORM
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (email === "" || password === "") {

            alert("Please fill in all fields.");

            return;
        }

        alert("Login successful!");

        window.location.href = "dashboard.html";

    });

}


// ==========================================
// REGISTER FORM
// ==========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (
            name === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {

            alert("Please fill in all fields.");

            return;
        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}


// ==========================================
// CREATE BLOG FORM
// ==========================================

const blogForm = document.getElementById("blogForm");

if (blogForm) {

    blogForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("blogTitle").value;
        const author = document.getElementById("blogAuthor").value;
        const content = document.getElementById("blogContent").value;

        if (
            title === "" ||
            author === "" ||
            content === ""
        ) {

            alert("Please fill in all fields.");

            return;
        }

        const blog = {

            title: title,
            author: author,
            content: content,
            date: new Date().toLocaleDateString()

        };

        let blogs =
            JSON.parse(localStorage.getItem("blogs")) || [];

        blogs.push(blog);

        localStorage.setItem(
            "blogs",
            JSON.stringify(blogs)
        );

        alert("Blog published successfully!");

        window.location.href = "dashboard.html";

    });

}


// ==========================================
// DISPLAY BLOGS ON DASHBOARD
// ==========================================

const myBlogsContainer =
    document.getElementById("myBlogsContainer");

if (myBlogsContainer) {

    const blogs =
        JSON.parse(localStorage.getItem("blogs")) || [];

    if (blogs.length === 0) {

        myBlogsContainer.innerHTML = `
            <p>No blogs created yet.</p>
        `;

    } else {

        myBlogsContainer.innerHTML = "";

        blogs.forEach(function (blog, index) {

            const blogCard =
                document.createElement("div");

            blogCard.classList.add("dashboard-blog");

            blogCard.innerHTML = `

                <h3>${blog.title}</h3>

                <p>
                    <strong>Author:</strong>
                    ${blog.author}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${blog.date}
                </p>

                <p>
                    ${blog.content}
                </p>

                <button class="delete-blog">
                    Delete Blog
                </button>

                <hr>

            `;

            myBlogsContainer.appendChild(blogCard);


            // DELETE BLOG

            const deleteButton =
                blogCard.querySelector(".delete-blog");

            deleteButton.addEventListener(
                "click",
                function () {

                    const confirmDelete = confirm(
                        "Are you sure you want to delete this blog?"
                    );

                    if (confirmDelete) {

                        blogs.splice(index, 1);

                        localStorage.setItem(
                            "blogs",
                            JSON.stringify(blogs)
                        );

                        location.reload();

                    }

                }
            );

        });

    }

}


// ==========================================
// VIEW BLOGS BUTTON
// ==========================================

const viewBlogsButton =
    document.getElementById("viewBlogsButton");

if (viewBlogsButton) {

    viewBlogsButton.addEventListener(
        "click",
        function () {

            const blogsSection =
                document.querySelector(".my-blogs");

            if (blogsSection) {

                blogsSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

}


// ==========================================
// LOGOUT BUTTON
// ==========================================

const logoutButton =
    document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            alert("You have been logged out.");

            window.location.href = "login.html";

        }
    );

}