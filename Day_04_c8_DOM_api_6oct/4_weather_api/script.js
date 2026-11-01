let apikey = "dce8defee8675919b511e229e4c0af45";
let input = document.querySelector("input");

let button = document.querySelector("button");

function getLongLatlink(inp) {
  return `http://api.openweathermap.org/geo/1.0/direct?q=${inp}&limit=5&appid=${apikey}`;
}

function finallink(newurl) {
  return fetch(newurl)
    .then((data) => {
      return data.json();
    })
    .then((data) => {
      data = data[0];
      let lat = data.lat;
      let lon = data.lon;
      let getres = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apikey}`;
      return getres;
    })
    .catch((err) => {
      console.log(err);
    });
}

button.addEventListener("click", (ev) => {
  ev.preventDefault();
  let inp = input.value;

  let newurl = getLongLatlink(inp);
  finallink(newurl)
    .then((res) => {
      fetch(res)
        .then((res) => res.json())
        .then((data) => {
          data=data.main.temp;
          console.log(data)
        });
    })
    .catch((err) => {
      console.log(err);
    });
});
