const element = React.createElement("h1",{id:"first", className:"dheri", style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Day2 hai react ka");
const element2 = React.createElement("h4",{id:"second", className:"dheri", style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"there is a casmetic thing");

//ise react18 me chalta hai but wirring dega nahi chalane ke liye lsliye ise nahi likhte hai
//ReactDOM.render(element,document.getElementById('root'));

const div1 = React.createElement('div',{},[element,element2]);

//react18 wala code isme wirring nahi dega
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
//react root container:is

//yeha ye dono yek sath nahi print ho rahe hai koi yek i print ho raha hai to dono ko yek div me rakho
// Reactroot.render(element);
// Reactroot.render(element2);

Reactroot.render(div1);

// {/* <div>
//     <h1>day2 hai react ka</h1>
//     <h2>there is casmetic thing</h2>
// </div> */}