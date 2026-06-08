fetch("http://localhost:5000/projects")
.then(response => response.json())
.then(data => {

    let projectList = document.getElementById("projectList");

    data.forEach(project => {

        let div = document.createElement("div");

        div.className = "project-card";

        div.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
        `;

        projectList.appendChild(div);
    });

})
.catch(error => console.log(error));
