const listEL = document.querySelector(".list");

const updateUI = function (dataArr) {
  listEL.innerHTML = "";
  dataArr.forEach((user) => {
    const liEl = document.createElement("li");
    liEl.className =
      "bg-gray-800 shadow-2xl rounded-2xl p-6 hover:scale-105 transform transition duration-500 cursor-pointer";

    liEl.innerHTML = `
            <div class="mb-4">
                <h2 class="text-xl font-bold">${user.name}</h2>
                <p class="text-gray-400 text-sm">@${user.username}</p>
            </div>
            <p class="text-gray-300 mb-1"><strong>Email:</strong> ${user.email}</p>
            <p class="text-gray-300 mb-1"><strong>Phone:</strong> ${user.phone}</p>
            <p class="text-gray-300"><strong>Website:</strong> <a href="http://${user.website}" target="_blank" class="text-blue-300 hover:underline">${user.website}</a></p>
        `;

    listEL.append(liEl);
  });
};

const getData = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Malumot notogri olib kelingan");
    const data = await response.json();
    updateUI(data);
  } catch (error) {
    console.log(error.message);
  }
};

getData();
